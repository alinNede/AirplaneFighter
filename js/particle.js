export class Particle {
    constructor(effect, x, y, color) {
        this.effect = effect;
        this.originX = x;
        this.originY = y;
        this.x = this.originX;
        this.y = this.originY;
        this.color = this.color;
        this.size = this.effect.gap;
        this.vx = 0;
        this.vy = 0;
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

    }
}

export class Effect {
    constructor(object, width, height) {
        this.object = object;
        this.width = width;
        this.height = height;
        this.particlesArray = [];
        this.gap = 5;
        this.centerX = this.width * 0.5;
        this.centerY = this.height * 0.5;
        if (object.name === "defender") {
            this.x = this.centerX - this.object.image.width * 0.5;
            this.y = this.height - this.object.image.height * 0.5;         
        } else {
            this.x = this.centerX - this.object.image.width * 0.5;
            this.y = 0 + this.object.image.height * 0.5; 
        }
        
    }


}