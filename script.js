
const speaker = document.getElementById("speaker");
const dialogueText = document.getElementById("dialogueText");
const nextButton = document.getElementById("nextButton");

const welcome = document.getElementById("welcome");
const courtroom = document.getElementById("courtroom");

const dialogue = [

    {
        character: "SUN",
        text: "Well, well... A visitor from Earth."
    },

    {
        character: "SUN",
        text: "Your civilization has certainly caught our attention."
    },

    {
        character: "SUN",
        text: "I have watched your civilization for quite some time. Your achievements, your discoveries, your ambitions."
    },

    {
        character: "SUN",
        text: "But there's something troubling about your world."
    },

    {
        character: "SUN",
        text: "Have you ever wondered why justice seems to have different prices depending on who's asking for it?"
    },

    {
        character: "MARS",
        text: "They fight over territory, resources and power. Yet they call themselves civilized."
    },

    {
        character: "SATURN",
        text: "Perhaps the problem isn't simply human behaviour. Perhaps it's the systems they've built."
    },

    {
        character: "JUPITER",
        text: "And who benefits from those systems? That's the question nobody seems eager to answer."
    },

    {
        character: "NEPTUNE",
        text: "And what about those who never get the opportunity to speak?"
    },

    {
        character: "SUN",
        text: "Interesting..."
    },

    {
        character: "UNKNOWN VOICE",
        text: "LET THE CASE BEGIN."
    }

];

let currentLine = 0;

function showDialogue() {

    speaker.textContent = dialogue[currentLine].character;
    dialogueText.textContent = dialogue[currentLine].text;

    nextButton.textContent =
        currentLine === dialogue.length - 1
        ? "Enter the Court"
        : "Continue";
}

nextButton.addEventListener("click", function () {

    currentLine++;

    if (currentLine < dialogue.length) {
        showDialogue();
    } else {

        welcome.style.transition = "opacity 2s";
        welcome.style.opacity = "0";

        setTimeout(function () {

            welcome.classList.remove("active");
            courtroom.classList.add("active");

        }, 2000);
    }

});

showDialogue();

