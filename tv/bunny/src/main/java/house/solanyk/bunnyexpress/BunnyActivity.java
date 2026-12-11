package house.solanyk.bunnyexpress;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.app.UiModeManager;
import android.content.res.Configuration;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.view.InputDevice;
import android.view.KeyEvent;
import android.view.MotionEvent;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.util.Log;
import android.webkit.ConsoleMessage;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import java.io.InputStream;
import java.util.HashMap;
import java.util.Locale;
import java.util.Map;

/* Bunny Express on the Shield (and Android). The whole game is the web build in
   assets/game, served from a real https origin (so storage and the
   satellite photos behave exactly as on a phone). This activity only:
     - hosts it full screen and keeps the screen awake,
     - hands every remote / controller button to the page as nativeKey(code, down),
     - lends the page Android's text-to-speech voice (BunnyNative.speak),
     - closes when the page says so (Back on the title screen). */
public class BunnyActivity extends Activity {
    private static final String ORIGIN = "https://appassets.androidplatform.net";
    private WebView web;
    private TextToSpeech tts;
    private boolean ttsReady;

    @SuppressLint({"SetJavaScriptEnabled", "AddJavascriptInterface"})
    @Override
    protected void onCreate(Bundle saved) {
        super.onCreate(saved);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON | WindowManager.LayoutParams.FLAG_HARDWARE_ACCELERATED);
        web = new WebView(this);
        web.setBackgroundColor(Color.BLACK);
        web.setVerticalScrollBarEnabled(false);
        web.setHorizontalScrollBarEnabled(false);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        UiModeManager uiMode = (UiModeManager) getSystemService(UI_MODE_SERVICE);
        boolean isTvDevice = uiMode != null && uiMode.getCurrentModeType() == Configuration.UI_MODE_TYPE_TELEVISION;
        if (isTvDevice) s.setUserAgentString(s.getUserAgentString() + " BunnyExpressTV");
        s.setCacheMode(WebSettings.LOAD_DEFAULT);
        web.addJavascriptInterface(new Native(), "BunnyNative");
        web.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest req) {
                Uri u = req.getUrl();
                if (!"appassets.androidplatform.net".equals(u.getHost())) return null;
                String path = u.getPath();
                if (path == null || path.equals("/")) path = "/game/index.html";
                try {
                    InputStream in = getAssets().open(path.substring(1));
                    Map<String, String> h = new HashMap<>();
                    h.put("Access-Control-Allow-Origin", "*");
                    return new WebResourceResponse(mime(path), mime(path).startsWith("text") || path.endsWith(".js") ? "utf-8" : null, 200, "OK", h, in);
                } catch (Exception e) {
                    return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", new HashMap<>(), null);
                }
            }
        });
        /* the game's console (its [perf] lines and any errors) goes to adb logcat, tag BunnyExpress */
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onConsoleMessage(ConsoleMessage m) {
                String t = m.message();
                if (m.messageLevel() == ConsoleMessage.MessageLevel.ERROR) Log.e("BunnyExpress", t + " @" + m.sourceId() + ":" + m.lineNumber());
                else if (t != null && (t.startsWith("[perf]") || m.messageLevel() == ConsoleMessage.MessageLevel.WARNING)) Log.i("BunnyExpress", t);
                return true;
            }
        });
        setContentView(web);
        immersive();
        web.loadUrl(ORIGIN + "/game/index.html");
        web.requestFocus();
        tts = new TextToSpeech(this, status -> {
            if (status == TextToSpeech.SUCCESS) {
                tts.setLanguage(Locale.US);
                tts.setPitch(1.25f);
                tts.setSpeechRate(0.95f);
                ttsReady = true;
            }
        });
    }

    private static String mime(String p) {
        if (p.endsWith(".html")) return "text/html";
        if (p.endsWith(".js")) return "application/javascript";
        if (p.endsWith(".css")) return "text/css";
        if (p.endsWith(".json")) return "application/json";
        if (p.endsWith(".svg")) return "image/svg+xml";
        if (p.endsWith(".png")) return "image/png";
        if (p.endsWith(".woff2")) return "font/woff2";
        if (p.endsWith(".mp3")) return "audio/mpeg";
        return "application/octet-stream";
    }

    private void immersive() {
        if (Build.VERSION.SDK_INT >= 30) {
            WindowInsetsController c = getWindow().getInsetsController();
            if (c != null) {
                c.hide(WindowInsets.Type.statusBars() | WindowInsets.Type.navigationBars());
                c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            }
        } else {
            getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_LAYOUT_STABLE);
        }
    }

    /* Every button goes to the game; it decides what each one means. */
    @Override
    public boolean dispatchKeyEvent(KeyEvent e) {
        int k = e.getKeyCode();
        if (k == KeyEvent.KEYCODE_HOME || k == KeyEvent.KEYCODE_VOLUME_UP || k == KeyEvent.KEYCODE_VOLUME_DOWN || k == KeyEvent.KEYCODE_VOLUME_MUTE || k == KeyEvent.KEYCODE_POWER) {
            return super.dispatchKeyEvent(e);
        }
        if (e.getAction() == KeyEvent.ACTION_DOWN && e.getRepeatCount() > 0) return true;
        boolean down = e.getAction() == KeyEvent.ACTION_DOWN;
        if (e.getAction() == KeyEvent.ACTION_DOWN || e.getAction() == KeyEvent.ACTION_UP) {
            send(k, down);
        }
        return true;
    }

    /* Thumbsticks, the hat and the analog triggers arrive as motion events,
       not keys. Turn them into the same d-pad / button codes, with a dead
       zone and hysteresis so a resting stick never drifts, and consume them
       so the page never sees the same input twice. */
    private final boolean[] held = new boolean[4]; /* up, down, left, right */
    private boolean rtHeld, ltHeld;
    private static final int[] DIRS = {KeyEvent.KEYCODE_DPAD_UP, KeyEvent.KEYCODE_DPAD_DOWN, KeyEvent.KEYCODE_DPAD_LEFT, KeyEvent.KEYCODE_DPAD_RIGHT};

    private void send(int code, boolean down) {
        web.evaluateJavascript("window.nativeKey && nativeKey(" + code + "," + down + ")", null);
    }

    private float axis(MotionEvent e, int a) {
        InputDevice d = e.getDevice();
        if (d == null) return 0;
        InputDevice.MotionRange r = d.getMotionRange(a, e.getSource());
        if (r == null) return 0;
        float v = e.getAxisValue(a);
        return Math.abs(v) > Math.max(r.getFlat(), 0.12f) ? v : 0;
    }

    @Override
    public boolean dispatchGenericMotionEvent(MotionEvent e) {
        int src = e.getSource();
        boolean pad = (src & InputDevice.SOURCE_JOYSTICK) == InputDevice.SOURCE_JOYSTICK || (src & InputDevice.SOURCE_GAMEPAD) == InputDevice.SOURCE_GAMEPAD;
        if (!pad || e.getAction() != MotionEvent.ACTION_MOVE) return super.dispatchGenericMotionEvent(e);
        float x = axis(e, MotionEvent.AXIS_X), y = axis(e, MotionEvent.AXIS_Y);
        float hx = axis(e, MotionEvent.AXIS_HAT_X), hy = axis(e, MotionEvent.AXIS_HAT_Y);
        if (Math.abs(hx) > Math.abs(x)) x = hx;
        if (Math.abs(hy) > Math.abs(y)) y = hy;
        float[] v = {-y, y, -x, x};
        for (int i = 0; i < 4; i++) {
            /* press past 0.6, release under 0.35: no chatter at the edge */
            if (!held[i] && v[i] > 0.6f) { held[i] = true; send(DIRS[i], true); }
            else if (held[i] && v[i] < 0.35f) { held[i] = false; send(DIRS[i], false); }
        }
        float rt = Math.max(axis(e, MotionEvent.AXIS_RTRIGGER), axis(e, MotionEvent.AXIS_GAS));
        float lt = Math.max(axis(e, MotionEvent.AXIS_LTRIGGER), axis(e, MotionEvent.AXIS_BRAKE));
        if (!rtHeld && rt > 0.5f) { rtHeld = true; send(KeyEvent.KEYCODE_BUTTON_R2, true); }
        else if (rtHeld && rt < 0.25f) { rtHeld = false; send(KeyEvent.KEYCODE_BUTTON_R2, false); }
        if (!ltHeld && lt > 0.5f) { ltHeld = true; send(KeyEvent.KEYCODE_BUTTON_L2, true); }
        else if (ltHeld && lt < 0.25f) { ltHeld = false; send(KeyEvent.KEYCODE_BUTTON_L2, false); }
        return true;
    }

    @Override
    public void onBackPressed() {
        /* Handled as a key above; never leave by accident. */
    }

    @Override
    protected void onResume() {
        super.onResume();
        immersive();
        web.onResume();
        web.evaluateJavascript("window.onShown && onShown()", null);
    }

    @Override
    protected void onPause() {
        for (int i = 0; i < 4; i++) {
            if (held[i]) { held[i] = false; send(DIRS[i], false); }
        }
        if (rtHeld) { rtHeld = false; send(KeyEvent.KEYCODE_BUTTON_R2, false); }
        if (ltHeld) { ltHeld = false; send(KeyEvent.KEYCODE_BUTTON_L2, false); }
        web.evaluateJavascript("window.onHidden && onHidden()", null);
        web.onPause();
        super.onPause();
    }

    @Override
    protected void onDestroy() {
        if (tts != null) tts.shutdown();
        web.destroy();
        super.onDestroy();
    }

    final class Native {
        @JavascriptInterface
        public void speak(String text) {
            if (ttsReady && text != null) tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, "bx");
        }

        @JavascriptInterface
        public void exit() {
            runOnUiThread(BunnyActivity.this::finish);
        }
    }
}
