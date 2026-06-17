function calculateAnalytics(){

    const entries =
    Storage.getEntries();

    let totalWords = 0;

    let longest = 0;

    entries.forEach(entry => {

        const text =
        entry.content
        .replace(
        /<[^>]*>/g,
        ""
        );

        const words =
        text.trim()
        ? text.split(/\s+/).length
        : 0;

        totalWords += words;

        if(words > longest){

            longest = words;
        }
    });

    document
    .getElementById(
    "wordCount"
    )
    .innerText =
    totalWords;

    document
    .getElementById(
    "longestEntry"
    )
    .innerText =
    longest;

    calculateStreak();
}

function calculateStreak(){

    const entries =
    Storage.getEntries();

    if(
        entries.length === 0
    ){

        document
        .getElementById(
        "currentStreak"
        )
        .innerText = 0;

        return;
    }

    const dates =
    entries
    .map(e =>
    new Date(
    e.createdAt
    )
    .toDateString()
    );

    const uniqueDates =
    [...new Set(dates)];

    uniqueDates.sort(
    (a,b)=>
    new Date(b) -
    new Date(a)
    );

    let streak = 1;

    for(
        let i=1;
        i<uniqueDates.length;
        i++
    ){

        const current =
        new Date(
        uniqueDates[i-1]
        );

        const previous =
        new Date(
        uniqueDates[i]
        );

        const diff =
        (
            current -
            previous
        ) /
        (1000*60*60*24);

        if(diff === 1){

            streak++;
        }
        else{

            break;
        }
    }

    document
    .getElementById(
    "currentStreak"
    )
    .innerText =
    streak;

    document
    .getElementById(
    "streakDays"
    )
    .innerText =
    `${streak} Day Streak`;
}

calculateAnalytics();