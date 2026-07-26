import speech_recognition as sr


def listen_to_voice():
    recognizer = sr.Recognizer()

    with sr.Microphone() as source:
        print("🎤 Listening... Speak in Kannada")
        recognizer.adjust_for_ambient_noise(source, duration=1)
        audio = recognizer.listen(source)

    try:
        text = recognizer.recognize_google(
            audio,
            language="kn-IN"
        )

        print("You said:", text)
        return text

    except sr.UnknownValueError:
        print("Could not understand the audio.")
        return ""

    except sr.RequestError as e:
        print("Speech recognition error:", e)
        return ""


if __name__ == "__main__":
    result = listen_to_voice()
    print("Final text:", result)