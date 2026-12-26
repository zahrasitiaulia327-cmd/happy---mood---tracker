let moods = JSON.parse(localStorage.getItem("happyMoods")) || [];

let selectedMood = null;

let currentDate = new Date();

const quotes = [
    "You are doing better than you think! 💗",
    "Small steps are still progress. 🌷",
    "You deserve happiness every day.✨",
    "It's okay to take a little rest. 🧸",
    "Believe in yourself, sunshine! ☀️",
    "You are enough, just as you are. 💕",
    "Tomorrow is another beautiful chance. 🌸"
];

document.querySelectorAll(".mood-btn").forEach(butto => {
    button.addEventListener("click", function() {

        document.querySelectorAll(".mood-btn").forEach(btn => {
            btn.classList.add("selected");
        });

        this.classList.add("selected");

        selectedMood = {
            name: this.dataset.mood,
            emoji: this.dataset.emoji
        };
    });
});

function saveMood() {

    if (!selectedMood) {
        alert("Please choose your mood first! 💗");
        return;
    }

    const note = document.getElementById("moodNote").value.trim();

    const today = new Date().tolocaleDateString("en-CA");

    const ExistingIndex = moods.findIndex(m => m.date === today);

    const newEntry = {
        date: today,
        mood: selectedMood.name,
        emoji: selectedMood.emoji,
        note: note
    };

    if (existingIndex >= 0) {
        mood[existingIndex] = newEntry;
    } else {
        moods.push(newEntry);
    }

    localStorage.setItem("happyMoods", JSON.stringify(moods));

    document.getElementById("saveMessage").textcontent =
    "Your mood has been saved successfully! 💕";

    document.getElementById("moodNote").value = "";

    document.querySelectorAll("mood-btn").forEach(btn => {
        btn.classList.remove("selected");
    });

    selectedMood = null;

    renderAll();
}

function newQuote() {

    const random = Math.floor(Math.random() * quotes.length);

    dosument.getElementById("quote").textContent =
    quote[random];
}

function renderJournal() {

    const list = document.getElementById("journalList");

    list.innerHTML = "";

    if (moods.length === 0) {
        list.innerHTML =
            "<div class='journal-card'>No journal yet. Start writing your story! 🌷</div>";
        return;
    }

    const sorted = [...moods].sort((a, b) =>
        b.date.localeCompare(a.date)
    );

    sorted.forEach((item, index) => {

        const entry = document.createElement("div");
        entry.className = "entry";

        const information = document.createElement("div");

        const title = document.createElement("strong");
        title.textContent = item.emoji + " " + item.mood;

        const date = document.createElement("small");
        date.textContent = " • " + item.date;

        const note = document.createElement("p");
        note.textContent = item.note || "No note added.";

        information.append(title, date, note);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", () => {
            deleteMood(index);
        });

        entry.append(information, deleteButton);
        list.appendChild(entry);
    });
}

function deleteMood(index) {

    if (confirm("Are you sure you want to delete this entry?")) {

        const sorted = [...moods].sort((a, b) =>
            b.date.localeCompare(a.date)
        );

        const target = sorted[index];

        moods = moods.filter(item => item.date !== target.date);

        localStorage.setItem("happyMoods", JSON.stringify(moods));

        renderAll();
    }
}

function deleteMood(index) {

    if (confirm("Are you sure you want to delete this entry?")) {

        const sorted = [...moods].sort((a, b) =>
            b.date.localeCompare(a.date)
        );

        const target = sorted[index];

        moods = moods.filter(item => item.date !== target.date);

        localStorage.setItem("happyMoods", JSON.stringify(moods));

        renderAll();
    }
}

function deleteMood(index) {

    if (confirm("Are you sure you want to delete this entry?")) {

        const sorted = [...moods].sort((a, b) =>
            b.date.localeCompare(a.date)
        );

        const target = sorted[index];

        moods = moods.filter(item => item.date !== target.date);

        localStorage.setItem("happyMoods", JSON.stringify(moods));

        renderAll();
    }
}

function deleteMood(index) {

    if (confirm("Are you sure you want to delete this entry?")) {

        const sorted = [...moods].sort((a, b) =>
            b.date.localeCompare(a.date)
        );

        const target = sorted[index];

        moods = moods.filter(item => item.date !== target.date);

        localStorage.setItem("happyMoods", JSON.stringify(moods));

        renderAll();
    }
}

function deleteMood(index) {

    if (confirm("Are you sure you want to delete this entry???")) {

        const sorted = [...moods].sort((a,b) =>
        b.date.localeCompare(a.date)
    );

    const target = sorted[index];

    moods = moods.filter(item => ite,.date !== target.date);

    localStorage.setItem("happyMoods", JSON.stringfy(moods));

    renderAll();
    }
}

function renderCalendar() {

    const grid = document.getElementById("calendarGrid");
    const month = currentDate.getMonth();

    const monthNames = [
        "January", "February", "March", "April", 
        "May", "June", "July", "August",
        "September", "October", "November", "December"
    ];

    document.getElementById("monthYear").textContent =
    monthNames[month] + " " + year;

    grid.innerHTML = "";

    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

    days.forEach(day => {
        const div = document.createElement("div");
        div.className = "day-name";
        div.textContent = day;
        grid.appendChild(div);
    });

    const firstDay = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();

    for (let i = 0; i < firstDay; i++) {
        grid.appendChild(document.createElement("div"));
    }

    const today = new Date().tolocalDateString("en-CA");

    for (let day = 1; day <= totalDays; deay++) {

        const div = document.createElement("div");

        div.className = "calendar-day";

        const dateKey = [
            year,
            string(month + 1).padStart(2, "0"),
            string(day).padStart(2, "0")
        ].join("-");

        const entry = moods.find(m => m.date === dateKey);

        if (dateKey === today) {
            div.classList.add("today");
        }

        const number = document.createElement("div");
        number.textContent = day;

        div.appendChild(number);

        if (entry) {
            const emoji = document.createElement("span");
            emoji.textContent = entry.emoji;
            div.appendChild(emoji);
            div.title = entry.mood;
        }

        grid.appendChild(div)
    }
}

function changeMonth(amount) {

    currentDate.setMonth(currentDate.getMonth() + amount);

    renderCalendar();
}

function renderStatistics() {

    const stats = document.getElementById("moodStats");

    stats.innerHTML = "";

    const moodTypes = [
        {name: "Happy", emoji: "🥰"},
        {name: "Good", emoji: "😊"},
        {name: "Normal", emoji: "😐"},
        {name: "Sad", emoji: "😢"},
        {name: "Tired", emoji: "😫"}
    ];

    const total = moods.length;

    moodTypes.forEach(type => {

        const count = moods.filter(
            item => item.mood === type.name
        ).length;

        const percentage = total === 0
            ? 0
            : Math.round((count / total) * 100);

        const row = document.createElement("div");
        row.className = "stat-row";

        const label = document.createElement("div");
        label.className = "stat-label";

        const name = document.createElement("span");
        name.textContent = type.emoji + " " + type.name;

        const percent = document.createElement("span");
        percent.textContent = percentage + "% (" + count + ")";

        label.append(name, percent);

        const background = document.createElement("div");
        background.className = "bar-bg";

        const bar = document.createElement("div");
        bar.className = "bar";
        bar.style.width = percentage + "%";

        background.appendChild(bar);
        row.append(label, background);

        stats.appendChild(row);
    });

    document.getElementById("totalEntries").textContent =
        "Total mood entries: " + total;
}

function renderAll() {
    renderJournal();
    renderCalendar();
    renderStatistics();
}

renderAll();

