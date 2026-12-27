const canvas = document.getElementById("petCanvas");
const ctx = canvas.getContext("2d");
const statusTExt = documnet.getElementById("status");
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
