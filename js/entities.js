import { createParticleBlueprint } from "./createParticleBlueprint.js";

class Particle {
    constructor(effect, offSetX, offSetY, color) {
        this.effect = effect;
        this.x = this.effect.startX + offSetX;
        this.y = this.effect.startY + offSetY;
        this.color = color;
        this.size = this.effect.gap;
        this.vx = 0;
        this.vy = -0.1;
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
    
    update() {
        this.x += this.vx;
        this.y += this.vy; 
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
    
    update() {
        this.particlesArray.forEach(particle => particle.update());
    }
}

export class Defender extends Effect {
    constructor(image, canvasWidth, canvasHeight) {
        const startX = canvasWidth * 0.5 - image.width * 0.5;
        const startY = canvasHeight - image.height;
        // starting point of drawing the image -- top left
        super(image, canvasWidth, canvasHeight, startX, startY);
        this.isExploding = false;
        this.vx = 0;
        this.vy = 0;


        this.keys = {
            left: false,
            right: false
        }
        window.addEventListener("keydown", e => {
            if (e.key === "ArrowLeft") {
                this.keys.left = true;
            }
            if (e.key === "ArrowRight") {
                this.keys.right = true;
            }
        });
        window.addEventListener("keyup", e => {
            if (e.key === "ArrowLeft") {
                this.keys.left = false;
            }
            if (e.key === "ArrowRight") {
                this.keys.right = false;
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
            if (this.keys.left && this.vx > -6) {
                --this.vx;         
                // gain 1 movement per frame
            }
            if (!this.key.left && this.vx < 0) {
                this.vx = 0; 
            }
            if (this.keys.right && this.vx < 6) {
                ++this.vx;
            }
            if (!this.keys.right && this.vx > 0) {
                this.vx = 0;
            }
            super.update(this.vx, this.vy);
        }

    }
}