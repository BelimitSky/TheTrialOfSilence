
// Find the main elements
const beginButton = document.getElementById("beginButton");
const welcomeScene = document.getElementById("welcome");
const courtroomScene = document.getElementById("courtroom");

// Hide the courtroom when the website first opens
courtroomScene.style.display = "none";

// Button interaction
beginButton.addEventListener("click", function () {

    // Fade out the welcome scene
    welcomeScene.style.opacity = "0";

    setTimeout(function () {

        // Hide the welcome scene
        welcomeScene.style.display = "none";

        // Show the courtroom
        courtroomScene.style.display = "block";

        // Fade in the courtroom
        courtroomScene.style.opacity = "1";

    }, 1000);

});
