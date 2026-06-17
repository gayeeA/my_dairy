const calendar =
document.getElementById(
    "calendar"
);

let currentDate =
new Date();

function renderCalendar() {

    if (!calendar) return;

    calendar.innerHTML = "";

    const month =
        currentDate.getMonth();

    const year =
        currentDate.getFullYear();

    const firstDay =
        new Date(
            year,
            month,
            1
        ).getDay();

    const daysInMonth =
        new Date(
            year,
            month + 1,
            0
        ).getDate();

    const header =
    document.createElement("div");

    header.className =
    "calendar-header";

    header.innerHTML = `
        <button id="prevMonth">
            ←
        </button>

        <div class="calendar-month">
            ${currentDate.toLocaleString(
                "default",
                {
                    month:"long"
                }
            )} ${year}
        </div>

        <button id="nextMonth">
            →
        </button>
    `;

    calendar.appendChild(header);

    const grid =
    document.createElement("div");

    grid.className =
    "calendar-grid";

    const dayNames = [
        "S","M","T",
        "W","T","F","S"
    ];

    dayNames.forEach(day => {

        const d =
        document.createElement("div");

        d.className =
        "calendar-day-name";

        d.innerText = day;

        grid.appendChild(d);
    });

    for (
        let i = 0;
        i < firstDay;
        i++
    ) {

        const empty =
        document.createElement("div");

        empty.className =
        "calendar-day empty";

        grid.appendChild(empty);
    }

    const entries =
    Storage.getEntries();

    const dates =
    entries.map(entry =>
        new Date(
            entry.createdAt
        ).toDateString()
    );

    for (
        let day = 1;
        day <= daysInMonth;
        day++
    ) {

        const cell =
        document.createElement("div");

        cell.className =
        "calendar-day";

        cell.innerText = day;

        const current =
        new Date(
            year,
            month,
            day
        );

        if (
            current.toDateString() ===
            new Date().toDateString()
        ) {
            cell.classList.add(
                "today"
            );
        }

        if (
            dates.includes(
                current.toDateString()
            )
        ) {
            cell.classList.add(
                "has-entry"
            );
        }

        cell.addEventListener(
            "click",
            () => {

                filterByDate(
                    current
                );
            }
        );

        grid.appendChild(cell);
    }

    calendar.appendChild(grid);

    document
    .getElementById(
        "prevMonth"
    )
    .onclick = () => {

        currentDate.setMonth(
            currentDate.getMonth() - 1
        );

        renderCalendar();
    };

    document
    .getElementById(
        "nextMonth"
    )
    .onclick = () => {

        currentDate.setMonth(
            currentDate.getMonth() + 1
        );

        renderCalendar();
    };
}

renderCalendar();