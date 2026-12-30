# Sound Hedgehog 🦔

A cozy, interactive pixel-art sound-reactive toy built with HTML, CSS, and JavaScript. Speak, hum, or clap into your microphone and watch a pixel hedgehog react to real-time volume levels.

## Features

- **Real-Time Microphone Reactivity**: Uses the browser's Web Audio API (`AudioContext` and `AnalyserNode`) to measure live input volume.
- **Dynamic States & Animations**:
  - **Quiet**: Cozy and calm idle pose.
  - **Chirp**: Gentle vertical wiggle when it hears talking or soft sounds.
  - **Surprised!**: Jumps up with quills raised, a tiny pixel heart, and a colorful burst of pixel sparks on loud noises.
- **Hand-Coded Pixel Sprite & Cute Styling**: 16×16 grid sprite rendered on an HTML `<canvas>` with a custom SVG favicon, warm sky-and-meadow background, and tactile pixel-styled controls.
- **Start / Stop Controls**: Toggle microphone listening cleanly with live volume and mode readouts.

## Project Structure

```text
sound-hedgehog/
├── index.html      # Page structure, buttons, live meter, and inline SVG favicon
├── style.css       # Cozy sky/meadow background, card layout, and button styles
├── script.js       # 16x16 hedgehog sprite, microphone volume analysis, and animations
└── README.md       # Project documentation
```

## Creator
It's me, Felicity, a coding enthusiast! Hope you enjoy this little hedgehog as much as I enjoyed making it! 💕
