const STORAGE_KEY = "myDiaryEntries";
const DRAFT_KEY = "myDiaryDraft";
const THEME_KEY = "myDiaryTheme";

const Storage = {

    getEntries() {
        return JSON.parse(
            localStorage.getItem(STORAGE_KEY)
        ) || [];
    },

    saveEntries(entries) {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(entries)
        );
    },

    addEntry(entry) {

        const entries =
            this.getEntries();

        entries.unshift(entry);

        this.saveEntries(entries);
    },

    deleteEntry(id) {

        let entries =
            this.getEntries();

        entries = entries.filter(
            e => e.id !== id
        );

        this.saveEntries(entries);
    },

    updateEntry(id, updates) {

        let entries =
            this.getEntries();

        entries = entries.map(entry =>
            entry.id === id
                ? { ...entry, ...updates }
                : entry
        );

        this.saveEntries(entries);
    },

    saveDraft(draft) {

        localStorage.setItem(
            DRAFT_KEY,
            JSON.stringify(draft)
        );
    },

    getDraft() {

        return JSON.parse(
            localStorage.getItem(DRAFT_KEY)
        ) || {};
    },

    saveTheme(theme) {

        localStorage.setItem(
            THEME_KEY,
            theme
        );
    },

    getTheme() {

        return localStorage.getItem(
            THEME_KEY
        ) || "scrapbook";
    }
};