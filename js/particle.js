import { createParticleBlueprint } from "./createParticleBlueprint.js";

export class Particle {
    constructor(effect, x, y, color) {
        this.effect = effect;
        this.originX = x;
        this.originY = y;
        this.x = x;
        this.y = y;
        this.color = color;
        this.size = this.effect.gap;
        this.vx = 0;
        this.vy = -0.1;
        this.ease = 0.1;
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

export class Effect {
    constructor(object, width, height) {
        this.object = object;
        this.width = width;
        this.height = height;
        this.particlesArray = [];
        this.gap = 1;
        this.centerX = this.width * 0.5;
        this.centerY = this.height * 0.5;
        if (object.name === "defender") {  
            this.startPosX = this.centerX - this.object.image.width * 0.5;
            this.startPosY = this.height - this.object.image.height;         
        } else if (object.name === "invader"){
            this.startPosX = Math.random() * (width - this.object.image.width);
            this.startPosY = 0; 
        } else {     
            this.startPosX = this.centerX;
            this.startPosY = this.height - 250;
        }
    }
    
    initialize(context) {
        const blueprint = createParticleBlueprint(this.object.image, this.gap);
        blueprint.forEach(p => {
            this.particlesArray.push(
                new Particle(this, this.startPosX + p.x, this.startPosY + p.y, p.color)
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