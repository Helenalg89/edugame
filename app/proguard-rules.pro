# Keep the methods JavaScript calls through the WebView bridge.
-keepclassmembers class com.edugame.app.SpeechBridge {
    @android.webkit.JavascriptInterface <methods>;
}
