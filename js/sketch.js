let sound, analyzer;

async function setup() {
  createCanvas(windowWidth, windowHeight);
  sound = await loadSound("sound/Kosmorider-Night.mp3");

  analyzer = new P5.amplitude();
  analyzer.setInput(sound);
}

function draw() {
  let vol = analyzer.getLevel();
}

function mousePressed() {
  print(sound.isPlaying());

  if (!sound.isPlaying()) {
    sound.play();
    sound.loop();
  }
}
