function generate() {
  let text = document.getElementById("mood").value.toLowerCase();
  let emotion = "Calm";
  let music = "Soft instrumental music";

  let audio = document.getElementById("player");

  if (text.includes("sad")) {
    emotion = "Sad";
    music = "Slow tempo, minor scale music";
    audio.src = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3";
  }
  else if (text.includes("happy")) {
    emotion = "Happy";
    music = "Fast tempo, major scale music";
    audio.src = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3";
  }
  else if (text.includes("energetic")) {
    emotion = "Energetic";
    music = "High beat energetic music";
    audio.src = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3";
  }
  else {
    emotion = "Calm";
    music = "Relaxing background music";
    audio.src = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3";
  }

  document.getElementById("emotion").innerText =
    "Detected Emotion: " + emotion;

  document.getElementById("music").innerText =
    "Generated Music Type: " + music;

  audio.pause();   // important
  audio.load();    // VERY important
  audio.play();    // now it will ALWAYS play
}