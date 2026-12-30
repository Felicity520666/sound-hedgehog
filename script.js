const canvas = document.getElementById("petCanvas");
const ctx = canvas.getContext("2d");
const statusText = document.getElementById("status");
const meterText = document.getElementById("meter");
const micBtn = document.getElementById("micBtn");
const stopBtn = document.getElementById("stopBtn");

const CELL = 10;

const PALETTE = {
    B: "#2b2420",
    S: "#8c583a",
    F: "#f3c69f",
    N: "#ff8fa3",
    Y: "#ffd166",
};

const hedgehogQuiet = [
    "................",
    "....B.B.B.B.....",
    "...BSSBSSBSB....",
    "..BSSSSSSSSSB...",
    ".BSSSSSSSSSSSB..",
    ".BSSSSSSSSSSSB..",
    ".BSSSSSSSSSSSB..",
    ".BSSSFFFFFFFB...",
    ".BSSBFFFFFFFB.BB",
    ".BSSBFFFBNFFB.BB",
    "..BSSBFFFFFFB...",
    "..BBSSSSSSSSBB..",
    "...BBBB..BBBB...",
    "................",
    "................",
    "................",
];

const hedgehogLoud = [
    "..Y..........Y..",
    "....B.B..B.B....",
    "...BSSB..BSSB...",
    "..BSSSSBBSSSSB..",
    ".BSSSSSSSSSSSSB.",
    ".BSSSSSSSSSSSSB.",
    ".BSSSFFFFFFFB.Y.",
    ".BSSBFFFFFFFB...",
    ".BSSBFFFBNFFB...",
    "..BSSBFFFFFFB...",
    "..BBSSSSSSSSBB..",
    "...BBBB..BBBB...",
    "................",
    "................",
    "................",
    "................",
];

function drawHedgehog(frame, offsetY = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let row = 0; row < frame.length; row++) {
        for (let col = 0; col < frame[row].length; col++) {
            const ch = frame[row][col];
            if (ch !=="." && PALETTE[ch]) {
                ctx.fillStyle = PALETTE[ch];
                ctx.fillRect(col * CELL, row * CELL + offsetY, CELL, CELL);
            }
        }
    }
}

drawHedgehog(hedgehogQuiet, 0);

let audioContext = null;
let analyser = null;
let micStream = null;
let dataArray = null;
let loopId = null;

function getVolumeLevel() {
    if (!analyser || !dataArray) return 0;
    analyser.getByteFrequencyData(dataArray);
    let sum = 0;
    for (let i = 0; i < dataArray.length; i++) {
        sum += dataArray[i];
    }
    return Math.round(sum / dataArray.length);
}

function updateReaction() {
    const vol = getVolumeLevel();

    if (vol < 15) {
        meterText.textContent = `Volume: ${vol} | Mode: Quiet`;
        statusText.textContent = "Hedgehog is cozy and quiet.";
        drawHedgehog(hedgehogQuiet, 0);
    } else if (vol < 48) {
        meterText.textContent = `Volume: ${vol} | Mode: Chirp`;
        statusText.textContent = "Hedgehog hears you talking!";
        const wiggleY = Math.sin(Date.now() / 80) * 3;
        drawHedgehog(hedgehogQuiet, wiggleY);
    } else {
        meterText.textContent = `Volume: ${vol} | Mode: Surprised!`;
        statusText.textContent = "Whoa! Loud noise! Quills up!";
        drawHedgehog(hedgehogLoud, -8);
        drawLoudBurst();
    }

    loopId = requestAnimationFrame(updateReaction);
}

async function startMic() {
    try {
        micStream = await navigator.mediaDevices.getUserMedia({ audio: true});
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) {
            throw new Error("Web Audio API is unavailable");
        }
        audioContext = new AudioCtx();
        analyser = audioContext.createAnalyser();
        analyser.fftSize = 256;

        const source = audioContext.createMediaStreamSource(micStream);
        source.connect(analyser);

        dataArray = new Uint8Array(analyser.frequencyBinCount);
        micBtn.disabled = true;
        stopBtn.disabled = false;
        statusText.textContent = "Mic is live! Try speaking or clapping.";
        if (loopId) {
            cancelAnimationFrame(loopId);
        }
        updateReaction();
    } catch (err) {
        if (micStream) {
            micStream.getTracks().forEach((track) => track.stop());
            micStream = null;
        }
        if (audioContext) {
            audioContext.close();
            audioContext = null;
        }
        analyser = null;
        dataArray = null;
        statusText.textContent = "Mic permission denied or unavailable.";
    }
}

function stopMic() {
    if (loopId) {
        cancelAnimationFrame(loopId);
        loopId = null;
    }
    if (micStream) {
        micStream.getTracks().forEach((track) => track.stop());
        micStream = null;
    }
    if (audioContext) {
        audioContext.close();
        audioContext = null;
    }
    analyser = null;
    dataArray = null;
    micBtn.disabled = false;
    stopBtn.disabled = true;
    meterText.textContent = "Volume: 0 | Mode: Quiet";
    statusText.textContent = "Mic stopped.";
    drawHedgehog(hedgehogQuiet, 0);
}

micBtn.addEventListener("click", startMic);
stopBtn.addEventListener("click", stopMic);

function drawTinyHeart(x, y) {
    ctx.fillStyle = "#ff758f";
    ctx.fillRect(x + 10, y, 10, 10);
    ctx.fillRect(x + 30, y, 10, 10);
    ctx.fillRect(x, y + 10, 50, 10);
    ctx.fillRect(x + 10, y + 20, 30, 10);
    ctx.fillRect(x + 20, y + 30, 10, 10);
}

function drawLoudBurst() {
    const color = ["#ff758f", "#ffd166", "#72efdd", "#bdb2ff"];
    const offsets = [
        [15, 15],
        [135, 15],
        [10, 80],
        [140, 80],
        [25, 135], 
        [125, 135],
        [75, 10],
    ];

    for(let i = 0; i < offsets.length; i++) {
        ctx.fillStyle = color[i % color.length];
        ctx.fillRect(offsets[i][0], offsets[i][1], 10, 10);
    }
}