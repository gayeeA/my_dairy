const editor =
document.getElementById("editor");

const titleInput =
document.getElementById("entryTitle");

const moodInput =
document.getElementById("entryMood");

/* =====================
Toolbar Commands
===================== */

document
.querySelectorAll(".toolbar button")
.forEach(btn => {

    btn.addEventListener("click", () => {

        const command =
            btn.dataset.command;

        const value =
            btn.dataset.value || null;

        document.execCommand(
            command,
            false,
            value
        );

        editor.focus();
    });

});

/* =====================
Word Count
===================== */

function updateEditorStats() {

    const text =
        editor.innerText.trim();

    const words =
        text
        ? text.split(/\s+/).length
        : 0;

    document.getElementById(
        "wordCount"
    ).innerText = words;

    document.getElementById(
        "readingTime"
    ).innerText =
        Math.max(
            1,
            Math.ceil(words / 200)
        ) + " min";
}

editor.addEventListener(
    "input",
    updateEditorStats
);

/* =====================
Draft Autosave
===================== */

function saveDraft() {

    Storage.saveDraft({

        title:
            titleInput.value,

        mood:
            moodInput.value,

        content:
            editor.innerHTML
    });
}

function loadDraft() {

    const draft =
        Storage.getDraft();

    titleInput.value =
        draft.title || "";

    moodInput.value =
        draft.mood || "Happy";

    editor.innerHTML =
        draft.content || "";
}

setInterval(
    saveDraft,
    2000
);

loadDraft();