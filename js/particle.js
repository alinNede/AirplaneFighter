export class Particle {
    constructor(effect) {
        this.originX = 100;
        this.originY = 0;
        this.size = 30;
    }

    draw(context) {
        context.fillStyle = "black";
        context.fillRect(this.originX, this.originY, 100, 120);
        console.log(context);
    }
}

export class Effect {
    constructor(object, width, height) {
        this.object = object;
        this.width = width;
        this.height = height;
        this.particlesArray = [];
        this.size = 30;
        
    }


}