package com.edugame.app

import android.content.Context
import android.speech.tts.TextToSpeech
import android.webkit.JavascriptInterface
import java.util.Locale

/**
 * Fallback voice for the game. Instructions are normally played from the recorded
 * clips in `assets/audio/`; the game only calls this bridge when a clip is missing.
 */
class SpeechBridge(context: Context) {

    @Volatile
    private var ready = false
    private val tts: TextToSpeech = TextToSpeech(context.applicationContext, ::onInit)

    private fun onInit(status: Int) {
        ready = status == TextToSpeech.SUCCESS
        if (ready) {
            tts.setSpeechRate(0.9f)
            tts.setPitch(1.15f)
        }
    }

    @JavascriptInterface
    fun speak(text: String?, languageTag: String?) {
        if (!ready || text.isNullOrBlank() || text.length > MAX_TEXT_LENGTH) return
        val tag = languageTag?.takeIf { it in SUPPORTED_LANGUAGES } ?: return
        val locale = Locale.forLanguageTag(tag)
        if (tts.isLanguageAvailable(locale) >= TextToSpeech.LANG_AVAILABLE) tts.setLanguage(locale)
        tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, UTTERANCE_ID)
    }

    @JavascriptInterface
    fun stop() {
        tts.stop()
    }

    fun shutdown() {
        tts.shutdown()
    }

    companion object {
        const val NAME = "AndroidBridge"
        private const val UTTERANCE_ID = "edugame"
        private const val MAX_TEXT_LENGTH = 200
        private val SUPPORTED_LANGUAGES = setOf("es-ES", "en-US")
    }
}
