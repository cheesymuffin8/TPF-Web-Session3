export function playTrack(coverFile, audioFile) {
    const audio = document.querySelector("#audioPlayer audio");
    const cover = document.querySelector("#musicCover img");

    cover.src = "img/" + coverFile;
    audio.src = "Mp3/" + audioFile;

    audio.onerror = () => console.error("Audio failed to load:", audio.src);
    audio.load();
}