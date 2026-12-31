export function createParticleBlueprint(image, gap) {
    const width = image.width;
    const height = image.height;
    const offCanvas = document.createElement("canvas");
    const offCtx = offCanvas.getContext("2d", { willReadFrequently: true });
    offCanvas.width = image.width;
    offCanvas.height = image.height;
    offCtx.drawImage(image, 0, 0);
    const pixels = offCtx.getImageData(0, 0, width, height).data;
    const data = [];
    for (let y = 0; y < height; y += gap) {
        for(let x = 0; x < width; x += gap) {
            const index = (y * width + x) * 4;
            if (pixels[index + 3] > 0) {
                data.push({
                    x, 
                    y,
                    color: `rgb(${pixels[index]},${pixels[index + 1]},${pixels[index + 2]})`
                });
            }
        }
    }
    return data;
}