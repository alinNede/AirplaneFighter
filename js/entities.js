import { createParticleBlueprint } from "./createParticleBlueprint.js";

class Particle {
    constructor(effect, offSetX, offSetY, color) {
        this.effect = effect;
        this.x = this.effect.startX + offSetX;
        this.y = this.effect.startY + offSetY;
        this.color = color;
        this.size = this.effect.gap;
        this.accelerationX = 0;
        this.accelerationY = 0;
        this.ease = 0.2;
        this.friction = 0.70;
        this.dx = 0;
        this.dy = 0;
        this.force = 0;
        this.angle = 0;
    }
    
    draw(context) {
        context.fillStyle = this.color;
        context.fillRect(this.x, this.y, this.size, this.size);
    }
    
    update(accelerationX, accelerationY) {
        this.accelerationX = accelerationX;
        this.accelerationY = accelerationY;

        this.x += accelerationX;
        this.y += accelerationY; 
    }
}

class Effect {
    constructor(image, canvasWidth, canvasHeight, startX, startY) {
        this.image = image;
        this.canvasWidth = canvasWidth;
        this.canvasHeight = canvasHeight;
        this.startX = startX;
        this.startY = startY;
        this.particlesArray = [];
        this.gap = 4;
    }
    
    initialize(context) {
        const blueprint = createParticleBlueprint(this.image, this.gap);
        blueprint.forEach(p => {
            this.particlesArray.push(
                new Particle(this, p.x, p.y, p.color)
            )   
        });
    }
    
    draw(context) {
        this.particlesArray.forEach(particle => particle.draw(context));
    }
    
    update(accelerationX, accelerationY) {
        this.particlesArray.forEach(particle => particle.update(accelerationX, accelerationY));
    }
}

export class Defender extends Effect {
    constructor(image, canvasWidth, canvasHeight) {
        const startX = canvasWidth * 0.5 - image.width * 0.5;
        const startY = canvasHeight - image.height;
        // starting point of drawing the image -- top left
        super(image, canvasWidth, canvasHeight, startX, startY);
        this.isExploding = false;
        this.accelerationX = 0;
        this.accelerationY = 0;

        this.keys = {
            left: false,
            right: false,
            up: false,
            down: false
        }
        window.addEventListener("keydown", e => {
            if (e.key === "ArrowLeft") {
                this.keys.left = true;
            }
            if (e.key === "ArrowRight") {
                this.keys.right = true;
            }
            if (e.key === "ArrowUp") {
                this.keys.up = true;
            }
            if (e.key === "ArrowDown") {
                this.keys.down = true;
            }
        });
        window.addEventListener("keyup", e => {
            if (e.key === "ArrowLeft") {
                this.keys.left = false;
            }
            if (e.key === "ArrowRight") {
                this.keys.right = false;
            }
            if (e.key === "ArrowUp") {
                this.keys.up = false;
            }
            if (e.key === "ArrowDown") {
                this.keys.down = false;
            }
        });
    }

    initialize() {
        super.initialize();
    }

    draw(context) {
        super.draw(context);
    }

    update() {
        if (!this.isExploding) {
            if (this.keys.left && this.accelerationX > -6) {
                --this.accelerationX;         
            }
            if (!this.keys.left && this.accelerationX < 0) {
                this.accelerationX = 0; 
            }
            if (this.keys.right && this.accelerationX < 6) {
                ++this.accelerationX;
            }
            if (!this.keys.right && this.accelerationX > 0) {
                this.accelerationX = 0;
            }

            if (this.keys.up && this.accelerationY > -6) {
                --this.accelerationY;         
            }
            if (!this.keys.up && this.accelerationY < 0) {
                this.accelerationY = 0; 
            }
            if (this.keys.down && this.accelerationY < 6) {
                ++this.accelerationY;
            }
            if (!this.keys.down && this.accelerationY > 0) {
                this.accelerationY = 0;
            }
            super.update(this.accelerationX, this.accelerationY);
        }
    }
}