// Identify the background music player
const music = document.getElementById("background-music");

// Identify the current song
const song = music.querySelector("source").getAttribute("src");

// Create a separate storage key for each song
const songTime = song + "-time";

// Restore music settings
function restoreMusic() {

    music.currentTime = Number(sessionStorage.getItem(songTime)) || 0;

    music.volume = Number(sessionStorage.getItem("musicVolume") ?? 0.25);

    music.muted = sessionStorage.getItem("musicMuted") === "true";

    // Attempt automatic playback
    if (sessionStorage.getItem("musicPlaying") !== "false") {
        music.play().catch(function (error) {
            console.log("Automatic playback blocked:", error);
        });
    }
}

// Restore settings when audio is ready
if (music.readyState >= 1) {
    restoreMusic();
} else {
    music.addEventListener("loadedmetadata", restoreMusic);
}

// Save the playback position
music.addEventListener("timeupdate", function () {
    sessionStorage.setItem(songTime, music.currentTime);
});

// Save playing status
music.addEventListener("play", function () {
    sessionStorage.setItem("musicPlaying", "true");
});

// Save paused status
music.addEventListener("pause", function () {
    sessionStorage.setItem("musicPlaying", "false");
});

// Save volume and muted settings
music.addEventListener("volumechange", function () {
    sessionStorage.setItem("musicVolume", music.volume);
    sessionStorage.setItem("musicMuted", music.muted);
});

// Save settings before leaving the webpage
window.addEventListener("pagehide", function () {
    sessionStorage.setItem(songTime, music.currentTime);
    sessionStorage.setItem("musicVolume", music.volume);
    sessionStorage.setItem("musicMuted", music.muted);
});

// Start music after the visitor's first interaction
document.addEventListener("click", function () {
    if (music.paused && sessionStorage.getItem("musicPlaying") !== "false") {
        music.play().catch(function (error) {
            console.log("Playback blocked:", error);
        });
    }
}, { once: true });