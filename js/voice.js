const voiceBtn =
document.getElementById("voiceBtn");

let recognition;

if (
    "webkitSpeechRecognition" in window ||
    "SpeechRecognition" in window
) {

    const SpeechRecognition =
        window.SpeechRecognition ||
        window.webkitSpeechRecognition;

    recognition =
        new SpeechRecognition();

    recognition.continuous = true;
    recognition.interimResults = true;

    voiceBtn.addEventListener(
        "click",
        () => {

            recognition.start();

            voiceBtn.innerText =
            "🎙 Listening...";
        }
    );

    recognition.onresult =
    function(event){

        let transcript = "";

        for(
            let i=event.resultIndex;
            i<event.results.length;
            i++
        ){

            transcript +=
            event.results[i][0].transcript;
        }

        editor.innerHTML +=
        `<p>${transcript}</p>`;

        updateEditorStats();
    };

    recognition.onend =
    function(){

        voiceBtn.innerText =
        "🎤 Voice";
    };
}
else{

    voiceBtn.disabled = true;

    voiceBtn.innerText =
    "Voice Unsupported";
}