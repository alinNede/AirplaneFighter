import { Defender } from "./js/entities.js";

window.addEventListener("load", function() {
    const canvas = document.getElementById("canvas1");
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const player = new Defender(document.getElementById("defender"), canvas.width, canvas.height);
    player.initialize();

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        player.draw(ctx);
        player.update();
        window.requestAnimationFrame(animate);
    }

    // animate();
});
