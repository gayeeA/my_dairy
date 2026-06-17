const grid =
document.getElementById(
    "entriesGrid"
);

const modal =
document.getElementById(
    "entryModal"
);

const modalBody =
document.getElementById(
    "modalBody"
);

function createCard(entry) {

    const card =
    document.createElement("div");

    card.className =
    "entry-card glass";

    if (entry.favorite)
        card.classList.add(
            "favorited"
        );

    if (entry.pinned)
        card.classList.add(
            "pinned"
        );

    let imageHTML = "";

    if (
        entry.images &&
        entry.images.length
    ) {

        imageHTML = `
        <img
        class="entry-image"
        src="${entry.images[0]}">
        `;
    }

    card.innerHTML = `
        ${imageHTML}

        <div class="entry-title">
            ${entry.title}
        </div>

        <div class="entry-date">
            ${new Date(
                entry.createdAt
            ).toLocaleString()}
        </div>

        <div class="mood-tag">
            ${entry.mood}
        </div>

        <div class="entry-content">
            ${
                entry.content
                .replace(/<[^>]*>/g,'')
                .slice(0,180)
            }...
        </div>

        <div class="entry-actions">

            <button
            class="favorite"
            onclick="toggleFavorite(${entry.id})">
            ⭐
            </button>

            <button
            class="pin"
            onclick="togglePin(${entry.id})">
            📌
            </button>

            <button
            class="delete"
            onclick="removeEntry(${entry.id})">
            🗑
            </button>

        </div>
    `;

    card.addEventListener(
        "click",
        e => {

            if (
                e.target.tagName ===
                "BUTTON"
            ) return;

            openModal(entry);
        }
    );

    return card;
}

function renderEntries(
    entries = Storage.getEntries()
) {

    grid.innerHTML = "";

    entries
    .sort((a,b) => {

        if (
            a.pinned &&
            !b.pinned
        ) return -1;

        if (
            !a.pinned &&
            b.pinned
        ) return 1;

        return 0;
    })
    .forEach(entry => {

        grid.appendChild(
            createCard(entry)
        );
    });

    updateCounts();
}

function openModal(entry) {

    modal.style.display =
    "block";

    modalBody.innerHTML = `
        <h1>
            ${entry.title}
        </h1>

        <p>
            ${new Date(
                entry.createdAt
            ).toLocaleString()}
        </p>

        <hr>

        ${entry.content}
    `;
}

document
.getElementById("closeModal")
.addEventListener(
    "click",
    () => {

        modal.style.display =
        "none";
    }
);

function removeEntry(id) {

    Storage.deleteEntry(id);

    renderEntries();
}

function toggleFavorite(id) {

    const entry =
    Storage.getEntries()
    .find(e => e.id === id);

    Storage.updateEntry(
        id,
        {
            favorite:
            !entry.favorite
        }
    );

    renderEntries();
}

function togglePin(id) {

    const entry =
    Storage.getEntries()
    .find(e => e.id === id);

    Storage.updateEntry(
        id,
        {
            pinned:
            !entry.pinned
        }
    );

    renderEntries();
}

function updateCounts() {

    const entries =
    Storage.getEntries();

    document
    .getElementById(
        "totalEntries"
    )
    .innerText =
    entries.length;

    document
    .getElementById(
        "favoriteCount"
    )
    .innerText =
    entries.filter(
        e => e.favorite
    ).length;
}

renderEntries();