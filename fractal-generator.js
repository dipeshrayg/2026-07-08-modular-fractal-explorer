// fractal-generator.js
// Procedural fractal generation using iterative algorithms

/**
 * Generate and render the Mandelbrot fractal.
 * @param {CanvasRenderingContext2D} ctx - Canvas rendering context.
 * @param {number} width - Width of the canvas.
 * @param {number} height - Height of the canvas.
 * @param {number} detailLevel - Iteration depth for fractal calculation.
 * @param {Object} params - Parameters for fractal generation.
 */
export function generateMandelbrot(ctx, width, height, detailLevel, params) {
    const maxIterations = detailLevel * 50;
    const scale = 3 / Math.min(width, height);
    const offsetX = params.offsetX || -2;
    const offsetY = params.offsetY || -1.5;

    for (let px = 0; px < width; px++) {
        for (let py = 0; py < height; py++) {
            const x0 = px * scale + offsetX;
            const y0 = py * scale + offsetY;
            let x = 0;
            let y = 0;
            let iteration = 0;

            while (x * x + y * y <= 4 && iteration < maxIterations) {
                const xtemp = x * x - y * y + x0;
                y = 2 * x * y + y0;
                x = xtemp;
                iteration++;
            }

            const color = iteration === maxIterations 
                ? 'black' 
                : params.color || `hsl(${(iteration / maxIterations) * 360}, 100%, 50%)`;
            ctx.fillStyle = color;
            ctx.fillRect(px, py, 1, 1);
        }
    }
}

/**
 * Generate and render the Julia Set fractal.
 * @param {CanvasRenderingContext2D} ctx - Canvas rendering context.
 * @param {number} width - Width of the canvas.
 * @param {number} height - Height of the canvas.
 * @param {number} detailLevel - Iteration depth for fractal calculation.
 * @param {Object} params - Parameters for fractal generation.
 */
export function generateJuliaSet(ctx, width, height, detailLevel, params) {
    const maxIterations = detailLevel * 50;
    const scale = 3 / Math.min(width, height);
    const offsetX = params.offsetX || -1.5;
    const offsetY = params.offsetY || -1.5;
    const cRe = params.cRe || -0.7;
    const cIm = params.cIm || 0.27015;

    for (let px = 0; px < width; px++) {
        for (let py = 0; py < height; py++) {
            let x = px * scale + offsetX;
            let y = py * scale + offsetY;
            let iteration = 0;

            while (x * x + y * y <= 4 && iteration < maxIterations) {
                const xtemp = x * x - y * y + cRe;
                y = 2 * x * y + cIm;
                x = xtemp;
                iteration++;
            }

            const color = iteration === maxIterations 
                ? 'black' 
                : params.color || `hsl(${(iteration / maxIterations) * 360}, 100%, 50%)`;
            ctx.fillStyle = color;
            ctx.fillRect(px, py, 1, 1);
        }
    }
}

/**
 * Generate and render the selected fractal (Mandelbrot or Julia Set).
 * @param {CanvasRenderingContext2D} ctx - Canvas rendering context.
 * @param {number} width - Width of the canvas.
 * @param {number} height - Height of the canvas.
 * @param {number} detailLevel - Iteration depth for fractal calculation.
 * @param {Object} params - Parameters for fractal generation.
 */
export function generateFractal(ctx, width, height, detailLevel, params) {
    // Simple logic to alternate between Mandelbrot and Julia sets
    if (params.seed % 2 < 1) {
        generateMandelbrot(ctx, width, height, detailLevel, params);
    } else {
        generateJuliaSet(ctx, width, height, detailLevel, params);
    }
}