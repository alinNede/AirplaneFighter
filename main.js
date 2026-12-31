import { Particle } from "./js/particle.js";
import { Effect } from "./js/particle.js";

const canvas = document.getElementById("canvas1");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const defender = {
    state: 1,
    name: "defender",
    image: document.getElementById("defender"),
}

new Effect(defender, canvas.width, canvas.height);
