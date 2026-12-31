
const subtitle = document.getElementById("subtitle");
const speaker = document.getElementById("speaker");

const startButton = document.getElementById("startButton");

const welcome = document.getElementById("welcome");
const courtroom = document.getElementById("courtroom");

const characters = [
    "sun",
    "mars",
    "saturn",
    "jupiter",
    "neptune"
];

const dialogue = [

    {
        character: "SUN",
        text: "Well, well... A visitor from Earth.",
        pitch: 0.85,
        rate: 0.9
    },

    {
        character: "SUN",
        text: "Your civilization has certainly caught our attention.",
        pitch: 0.85,
        rate: 0.9
    },

    {
        character: "SUN",
        text: "I have watched your civilization for quite some time. Your achievements, your discoveries, your ambitions.",
        pitch: 0.85,
        rate: 0.9
    },

    {
        character: "SUN",
        text: "But there's something troubling about your world.",
        pitch: 0.85,
        rate: 0.9
    },

    {
        character: "SUN",
        text: "Have you ever wondered why justice seems to have different prices depending on who's asking for it?",
        pitch: 0.85,
        rate: 0.9
    },

    {
        character: "MARS",
        text: "They fight over territory, resources and power. Yet they call themselves civilized.",
        pitch: 0.95,
        rate: 1
    },

    {
        character: "SATURN",
        text: "Perhaps the problem isn't simply human behaviour. Perhaps it's the systems they've built.",
        pitch: 0.8,
        rate: 0.85
    },

    {
        character: "JUPITER",
        text: "And who benefits from those systems? That's the question nobody seems eager to answer.",
        pitch: 0.7,
        rate: 0.9
    },

    {
        character: "NEPTUNE",
        text: "And what about those who never get the opportunity to speak?",
        pitch: 1.1,
        rate: 0.9
    },

    {
        character: "SUN",
        text: "Interesting...",
        pitch: 0.85,
        rate: 0.9
    },

    {
        character: "UNKNOWN VOICE",
        text: "LET THE CASE BEGIN.",
        pitch: 0.65,
        rate: 0.8
    }

];

let currentLine = 0;
let started = false;

function moveCharacter(name) {

    characters.forEach(id => {

        const planet = document.getElementById(id);

        planet.classList.remove(
            "is-speaking",
            "is-background"
        );

        if (id === name.toLowerCase()) {
            planet.classList.add("is-speaking");
        } else {
            planet.classList.add("is-background");
        }

    });

}

function speakLine() {

    if (currentLine >= dialogue.length) {
        enterCourtroom();
        return;
    }

    const line = dialogue[currentLine];

    speaker.textContent = line.character;
    subtitle.textContent = line.text;

    if (characters.includes(line.character.toLowerCase())) {
        moveCharacter(line.character);
    }

    // Prepare voice
    if ("speechSynthesis" in window) {

        window.speechSynthesis.cancel();

        const speech = new SpeechSynthesisUtterance(line.text);

        speech.lang = "en-US";
        speech.pitch = line.pitch;
        speech.rate = line.rate;
        speech.volume = 1;

        speech.onend = function () {

            currentLine++;

            setTimeout(speakLine, 1000);

        };

        speech.onerror = function () {

            currentLine++;

            setTimeout(speakLine, 1500);

        };

        window.speechSynthesis.speak(speech);

    } else {

        // Text-only fallback if speech is unavailable
        const duration = Math.max(
            3000,
            line.text.length * 65
        );

        setTimeout(function () {
            currentLine++;
            speakLine();
        }, duration);

    }

}

function enterCourtroom() {

    welcome.style.transition = "opacity 3s ease";
    welcome.style.opacity = "0";

    setTimeout(function () {

        welcome.classList.remove("active");

        courtroom.classList.add("active");

    }, 3000);

}

startButton.addEventListener("click", function () {

    if (started) return;

    started = true;

    startButton.style.display = "none";

    speakLine();

});

// Initial screen
welcome.classList.add("active");


