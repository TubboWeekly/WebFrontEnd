console.log("script loaded");

display();
function display() {
    let StreamerLive = false;
   // const player = new Twitch.Player("twitch-player", { channel: "Tubbo", width: 854, height: 480});
   //player.addEventListener(Twitch.Player.ONLINE, () => { StreamerLive = true; }); //1. Display Time Till stream [x]
   // player.addEventListener(Twitch.Player.OFFLINE, () => { StreamerLive = false; }); //2. Substitute for: LIVE if streamer live

    if (StreamerLive){
        document.getElementById("STime").textContent = "Tubbo is LIVE!";
    } else {
        displaySTime();
    }

}
function pad(n) {
    return String(n).padStart(2, "0");
}

function displaySTime() {
    console.log("Stream Countdown started");
    const now = Date.now()
    const StreamTime = new Date(now);
    StreamTime.setUTCHours(18, 0, 0, 0);
    if (StreamTime.getTime() <= now) {
        StreamTime.setUTCDate(StreamTime.getUTCDate() + 1);
    }
    const SecondsLeft =  Math.ceil((StreamTime.getTime() - now) / 1000);
    const hours   = Math.floor(SecondsLeft / 3600);
    const minutes = Math.floor(SecondsLeft / 60) % 60;
    const seconds = SecondsLeft % 60;
    const NewTime = pad(hours) + ":" + pad(minutes) + ":" + pad(seconds);
    document.getElementById("STime").textContent = "Standard Stream Time: " + NewTime;
    setTimeout(displaySTime, 250);
}

//dark light toggle
console.log("script loaded");

function calculateSettingAsThemeString({ localStorageTheme, systemSettingDark }) {
    if (localStorageTheme !== null) return localStorageTheme;
    return systemSettingDark.matches ? "dark" : "light";
}

const localStorageTheme = localStorage.getItem("theme");
const systemSettingDark = window.matchMedia("(prefers-color-scheme: dark)");
let currentThemeSetting = calculateSettingAsThemeString({ localStorageTheme, systemSettingDark });

const lightDarkB = document.getElementById("themeToggle");
console.log("button:", lightDarkB);

function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    currentThemeSetting = theme;
}

function toggleTheme() {
    const newTheme = currentThemeSetting === "dark" ? "light" : "dark";
    console.log("toggling to", newTheme);
    applyTheme(newTheme);
    localStorage.setItem("theme", newTheme);
}

applyTheme(currentThemeSetting);
lightDarkB.addEventListener("click", toggleTheme);




// Top button:
let topbutton = document.getElementById("topBtn");

// When user scrolls down 20px from the top, show button
window.onscroll = function() {scrollFunction()};

function scrollFunction() {
    if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
        topbutton.style.display = "block";
    } else {
        topbutton.style.display = "none";
    }
}

// Up
function topFunction() {
    document.body.scrollTop = 0; //  Safari
    document.documentElement.scrollTop = 0; // Chrome, Firefox, IE and Opera
}

let nav = document.getElementById("nav");
function navDisplay(){
    if(nav.style.display === "none") {
        nav.style.display= "block";
        
    } else {
        nav.style.display = "none";
    }
}