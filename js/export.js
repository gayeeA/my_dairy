document
.getElementById("exportJSON")
.addEventListener(
"click",
exportJSON
);

function exportJSON(){

    const entries =
    Storage.getEntries();

    const blob =
    new Blob(
        [
            JSON.stringify(
                entries,
                null,
                2
            )
        ],
        {
            type:
            "application/json"
        }
    );

    const a =
    document.createElement("a");

    a.href =
    URL.createObjectURL(blob);

    a.download =
    "my-diary-backup.json";

    a.click();
}

/* IMPORT */

document
.getElementById("importJSON")
.addEventListener(
"change",
importJSON
);

function importJSON(e){

    const file =
    e.target.files[0];

    if(!file) return;

    const reader =
    new FileReader();

    reader.onload =
    function(event){

        try{

            const data =
            JSON.parse(
                event.target.result
            );

            Storage.saveEntries(
                data
            );

            renderEntries();

            alert(
            "Backup imported."
            );

        }
        catch{

            alert(
            "Invalid backup."
            );
        }
    };

    reader.readAsText(file);
}

/* PDF EXPORT */

document
.getElementById("exportPDF")
.addEventListener(
"click",
exportPDF
);

function exportPDF(){

    const entries =
    Storage.getEntries();

    let content = "";

    entries.forEach(entry => {

        content += `
Title:
${entry.title}

Mood:
${entry.mood}

Date:
${new Date(
entry.createdAt
).toLocaleString()}

${entry.content
.replace(/<[^>]*>/g,"")}

--------------------------------
`;
    });

    const win =
    window.open();

    win.document.write(`
    <pre>
    ${content}
    </pre>
    `);

    win.print();
}