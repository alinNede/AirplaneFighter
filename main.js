import { Effect } from "./js/particle.js";

window.addEventListener("load", function() {
    const canvas = document.getElementById("canvas1");
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const defender = {
        state: 1,
        name: "defender",
        image: document.getElementById("defender")
    }
    const invader = {
        state: 1,
        name: "invader",
        image: document.getElementById("invader")
    }
    const gun = { 
        state: 1,
        name: "rochet",
        image: document.getElementById("rochet")
    }

    const player = new Effect(defender, canvas.width, canvas.height);
    const enemy= new Effect(invader, canvas.width, canvas.height);
    const rochet = new Effect(gun, canvas.width, canvas.height);

    player.initialize(ctx);
    enemy.initialize(ctx);
    rochet.initialize(ctx);

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        player.draw(ctx);
        enemy.draw(ctx);
        rochet.draw(ctx);
        player.update();
        enemy.update();
        rochet.update();
        window.requestAnimationFrame(animate);
    }

    animate();
});
