// audio-visualizer.js

/**
 * Initializes the audio visualizer by setting up the Web Audio Context
 * and connecting the analyser node to visualize audio input.
 * @param {HTMLCanvasElement} canvas The canvas element to draw the visualization on.
 */
export function initializeAudioVisualizer(canvas) {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const analyser = audioContext.createAnalyser();

    // Create an audio element and enable visualization
    const audio = new Audio();
    audio.src = 'https://cdn.pixabay.com/download/audio/2023/01/20/audio_8ebdf9dcd0.mp3?filename=futuristic-sci-fi-trailer-135631.mp3'; // Example audio URL
    audio.crossOrigin = "anonymous";
    audio.loop = true;
    audio.autoplay = true;
    audio.play();

    const audioSource = audioContext.createMediaElementSource(audio);
    audioSource.connect(analyser);
    analyser.connect(audioContext.destination);

    // Configure analyser
    analyser.fftSize = 256;
    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    const canvasCtx = canvas.getContext('2d');

    // Save context and data to a state object for updates
    audioVisualizerState = {
        analyser,
        dataArray,
        bufferLength,
        canvasCtx,
        canvas
    };
}

/**
 * Updates the audio visualization on the canvas.
 * @param {CanvasRenderingContext2D} ctx The canvas rendering context.
 * @param {number} width The canvas width.
 * @param {number} height The canvas height.
 */
export function updateAudioVisualization(ctx, width, height) {
    const { analyser, dataArray, bufferLength, canvasCtx, canvas } = audioVisualizerState;
    
    analyser.getByteFrequencyData(dataArray);

    // Clear the canvas
    canvasCtx.clearRect(0, 0, width, height);

    // Draw the frequency bars
    const barWidth = (width / bufferLength) * 2.5;
    let barHeight;
    let x = 0;

    for (let i = 0; i < bufferLength; i++) {
        barHeight = dataArray[i] / 2;

        const r = barHeight + 25 * (i / bufferLength);
        const g = 250 * (i / bufferLength);
        const b = 50;

        canvasCtx.fillStyle = `rgb(${r},${g},${b})`;
        canvasCtx.fillRect(x, height - barHeight / 2, barWidth, barHeight);

        x += barWidth + 1;
    }
}

/**
 * Internal state for the audio visualizer. This stores the audio analyser, frequency data,
 * and canvas context references.
 * @type {{ analyser: AnalyserNode, dataArray: Uint8Array, bufferLength: number, canvasCtx: CanvasRenderingContext2D, canvas: HTMLCanvasElement }}
 */
let audioVisualizerState = {
    analyser: null,
    dataArray: null,
    bufferLength: 0,
    canvasCtx: null,
    canvas: null
};