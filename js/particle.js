export class Particle {
    constructor(effect, x, y, color) {
        this.effect = effect;
        this.originX = x;
        this.originY = y;
        this.x = 0;
        this.y = 0;
        this.color = color;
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
            this.startPosX = this.centerX - this.object.image.width * 0.5;
            this.startPosY = this.height - this.object.image.height * 0.5;         
        } else {
            this.startPosX = this.centerX - this.object.image.width * 0.5;
            this.startPosY = 0 + this.object.image.height * 0.5; 
        }
        // event listener for defender => (solution inheritance or something else)
    }

    initailize(context) {
        context.drawImage(this.object.image, this.x, this.y);
        const pixels = context.getImageData(0, 0, this.width, this.height).data;
        for (let y = 0; y < this.height; y += this.gap) {
            for (let x = 0; x < this.width; x += this.gap) {
                const index = (y * this.width + x) * 4;
                if (pixels[index + 3] > 0) {
                    const red = pixels[index];
                    const green = pixels[index + 1];
                    const blue = pixels[index + 2];
                    // alpha index + 3
                    const color = "rgb(" + red + "," + green + "," + blue + ")";
                    this.particlesArray.push(new Particle(this, this.startPosX, this.startPosY, color));
                }
            }
        }
    }

    draw() {
        this.particlesArray.forEach(particle => particle.draw(context));
    }

    
}