# Sound Hedgehog

A tiny browser toy that turns your microphone into a trigger for a pixel hedgehog. Stay quiet and it chills out; speak up or clap and it gets startled.

![Sound Hedgehog screenshot](./preview.png)

**Live demo:** [https://felicity520666.github.io/sound-hedgehog/](https://felicity520666.github.io/sound-hedgehog/)

## What Happens When You Make Noise

The page reads the volume coming through your mic in real time and switches the hedgehog between three reactions:

- **Quiet** — calm and still.
- **Chirp** — a little vertical wiggle when it hears talking or softer sounds.
- **Surprised!** — quills up, a small jump, a tiny pink heart, and a burst of colorful pixel sparks when something loud happens.

There's a live volume readout right above the canvas along with **Start Mic** and **Stop Mic** buttons.

## Try It Out

The easiest way is opening the [live demo](https://felicity520666.github.io/sound-hedgehog/) and clicking **Start Mic** (you'll need to allow mic access in your browser). Try humming, talking, or clapping near your computer to see each mode kick in.

If you want to run it locally, clone the repo, open it in VS Code, and launch `index.html` with Live Server.

## Under the Hood

No frameworks or external libraries—just **HTML**, **CSS**, and **JavaScript**. The microphone volume comes from the browser's built-in **Web Audio API** (`AudioContext` + `AnalyserNode`), and the hedgehog is drawn on a `16x16` `<canvas>` grid. The tab icon is a small inline SVG.

## Why a Hedgehog?

My first idea for Hack Club's Tailon was a clickable virtual pet, so for this one I wanted to switch up the input completely and react to real-world sound instead of mouse clicks. A hedgehog felt like a funny fit—calm when things are peaceful, and instantly spiky when startled by a loud noise.

## A Few Fun Details

I spent extra time dressing up the page with a warm sky-and-meadow background, a crisp pixelated canvas frame, and that little spark burst for max volume. If you test it yourself, clapping works best for triggering the surprised mode!

## Creator
It's me, Felicity, a coding enthusiast! Hope you enjoy this little hedgehog as much as I enjoyed making it! 💕
