// Identify the background music player
const music = document.getElementById("background-music");

// Identify the current song
const song = music.querySelector("source").getAttribute("src");

// Create a separate storage key for each song
const songTime = song + "-time";

// Restore the music settings
music.addEventListener("loadedmetadata", function () {

    // Restore the song's playback position
    music.currentTime = Number(sessionStorage.getItem(songTime)) || 0;

    // Restore the volume or set it to 25 percent
    music.volume = Number(sessionStorage.getItem("musicVolume") ?? 0.25);

    // Restore the muted setting
    music.muted = sessionStorage.getItem("musicMuted") === "true";

    // Resume playback if music was previously playing
    if (sessionStorage.getItem("musicPlaying") === "false") {
        music.play().catch(function () {
            // Browser may require the visitor to press Play
        });
    }
});

// Save the playback position
music.addEventListener("timeupdate", function () {
    sessionStorage.setItem(songTime, music.currentTime);
});

// Save the playing status
music.addEventListener("play", function () {
    sessionStorage.setItem("musicPlaying", "true");
});

// Save the paused status
music.addEventListener("pause", function () {
    sessionStorage.setItem("musicPlaying", "false");
});

// Save the volume and muted settings
music.addEventListener("volumechange", function () {
    sessionStorage.setItem("musicVolume", music.volume);
    sessionStorage.setItem("musicMuted", music.muted);
});

// Save music settings before leaving the webpage
window.addEventListener("pagehide", function () {
    sessionStorage.setItem(songTime, music.currentTime);
    sessionStorage.setItem("musicVolume", music.volume);
    sessionStorage.setItem("musicMuted", music.muted);
});