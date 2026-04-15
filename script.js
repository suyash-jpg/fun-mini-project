let selectedDay = "";

function selectDay(day) {
    selectedDay = day;

    document.querySelectorAll(".days button").forEach(btn => {
        btn.classList.remove("active");
        if (btn.innerText === day) btn.classList.add("active");
    });
}


function typeText(text, element, speed = 30) {
    element.innerText = "";
    let i = 0;

    function typing() {
        if (i < text.length) {
            element.innerText += text.charAt(i);
            i++;
            setTimeout(typing, speed);
        }
    }
    typing();
}

function startPrediction() {
    if (!selectedDay) return alert("Select a day!");

    document.getElementById("loaderPopup").classList.remove("hidden");

    const steps = [
        "🤖 Contacting Jaadu...",
        "🚀 Consulting Elon Musk...",
        "🛰 Connecting NASA satellites...",
        "📞 Calling Stephen Hawking...",
        "🧬 Running DNA analysis...",
        "🌌 Decrypting space-time...",
        "🔭 Contacting Hubble Telescope...",
        "☀ Getting info from the Sun..."
    ];

    let i = 0;

    function run() {
        if (i < steps.length) {
            typeText(steps[i], document.getElementById("loadingText"));

            let percent = ((i + 1) / steps.length) * 100;
            document.getElementById("progress").style.width = percent + "%";

            i++;
            setTimeout(run, 900);
        } else {
            setTimeout(showResult, 600);
        }
    }

    run();
}

function showResult() {
    document.getElementById("loaderPopup").classList.add("hidden");
    document.getElementById("resultPopup").classList.remove("hidden");

    const nextDay = getNextDay(selectedDay);
    document.getElementById("finalText").innerHTML =
        `Yes, tomorrow is <b>${nextDay}</b>`;
}

function getNextDay(day) {
    const map = {
        Monday: "Tuesday",
        Tuesday: "Wednesday",
        Wednesday: "Thursday",
        Thursday: "Friday",
        Friday: "Saturday",
        Saturday: "Sunday",
        Sunday: "Monday"
    };
    return map[day];
}

function resetApp() {
    document.getElementById("resultPopup").classList.add("hidden");
}