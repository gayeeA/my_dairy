let uploadedImages = [];

document
.getElementById("imageUpload")
.addEventListener(
"change",
function(e){

    const files =
    [...e.target.files];

    uploadedImages = [];

    const preview =
    document.getElementById(
    "imagePreview"
    );

    preview.innerHTML = "";

    files.forEach(file => {

        const reader =
        new FileReader();

        reader.onload =
        function(event){

            uploadedImages.push(
            event.target.result
            );

            const img =
            document.createElement(
            "img"
            );

            img.src =
            event.target.result;

            img.className =
            "preview-image";

            preview.appendChild(
            img
            );
        };

        reader.readAsDataURL(
        file
        );
    });
});

document
.getElementById("saveEntryBtn")
.addEventListener(
"click",
saveEntry
);

function saveEntry(){

    const title =
    document
    .getElementById(
    "entryTitle"
    )
    .value;

    const mood =
    document
    .getElementById(
    "entryMood"
    )
    .value;

    const content =
    editor.innerHTML;

    if(
        !title ||
        !content
    ){

        alert(
        "Title and content required."
        );

        return;
    }

    const entry = {

        id: Date.now(),

        title,

        mood,

        content,

        images:
        uploadedImages,

        favorite:false,

        pinned:false,

        createdAt:
        new Date()
    };

    Storage.addEntry(
        entry
    );

    renderEntries();

    calculateAnalytics();

    renderCalendar();

    document
    .getElementById(
    "entryTitle"
    )
    .value = "";

    editor.innerHTML = "";

    uploadedImages = [];

    document
    .getElementById(
    "imagePreview"
    )
    .innerHTML = "";

    alert(
    "Entry Saved!"
    );
}

/* SEARCH */

document
.getElementById("searchInput")
.addEventListener(
"input",
filterEntries
);

/* MOOD FILTER */

document
.getElementById("moodFilter")
.addEventListener(
"change",
filterEntries
);

function filterEntries(){

    const search =
    document
    .getElementById(
    "searchInput"
    )
    .value
    .toLowerCase();

    const mood =
    document
    .getElementById(
    "moodFilter"
    )
    .value;

    let entries =
    Storage.getEntries();

    entries =
    entries.filter(entry => {

        const matchSearch =

        entry.title
        .toLowerCase()
        .includes(search)

        ||

        entry.content
        .toLowerCase()
        .includes(search);

        const matchMood =

        mood === "all"

        ||

        entry.mood === mood;

        return (
        matchSearch &&
        matchMood
        );
    });

    renderEntries(
    entries
    );
}

/* THEME */

const themeSelect =
document.getElementById(
"themeSelect"
);

themeSelect.value =
Storage.getTheme();

document.body.className =
Storage.getTheme();

themeSelect.addEventListener(
"change",
function(){

    document.body.className =
    this.value;

    Storage.saveTheme(
    this.value
    );
});