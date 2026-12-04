
// Navigation Menu

const menuButton = document.getElementById("menu-button");
const closeButton = document.getElementById("close-menu");
const sidebar = document.getElementById("sidebar");


// Open Sidebar

menuButton.addEventListener("click", function() {
    sidebar.classList.add("active");
});


// Close Sidebar

closeButton.addEventListener("click", function() {
    sidebar.classList.remove("active");
});


// Switch Between Website Pages

function showPage(pageId) {

    const pages = document.querySelectorAll(".page");

    pages.forEach(function(page) {
        page.style.display = "none";
    });

    const selectedPage = document.getElementById(pageId);

if (selectedPage.classList.contains("story-page")) {
    selectedPage.style.display = "grid";
} else {
    selectedPage.style.display = "block";
}

    sidebar.classList.remove("active");

    window.scrollTo(0, 0);
}


// Open an Individual Story

function showStory(personId) {
    showPage(personId);
}


// Close Sidebar With Escape Key

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        sidebar.classList.remove("active");
    }

});


// Start on Homepage

showPage("home");

// Opening Screen Animation

const introScreen = document.getElementById("intro-screen");

setTimeout(function() {
    document.getElementById("home").classList.add("intro-reveal");
}, 5300);

setTimeout(function() {
    introScreen.remove();
}, 4800);
