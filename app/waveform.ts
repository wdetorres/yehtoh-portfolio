// Each column plots the RGB levels in the corresponding slice of the frame.
// Brighter traces mean more pixels share that level.
export function drawWaveform(canvas: HTMLCanvasElement, image: HTMLImageElement) {
  const output = canvas.getContext("2d");
  const sample = document.createElement("canvas");
  const context = sample.getContext("2d", { willReadFrequently: true });
  if (!output || !context) return;

  const { width, height } = canvas;
  sample.width = width;
  sample.height = 360;
  context.drawImage(image, 0, 0, width, sample.height);
  const { data } = context.getImageData(0, 0, width, sample.height);
  const counts = new Uint16Array(width * height * 3);

  for (let i = 0; i < data.length; i += 4) {
    const x = (i / 4) % width;
    for (let channel = 0; channel < 3; channel++) {
      const y = 255 - data[i + channel];
      counts[(y * width + x) * 3 + channel]++;
    }
  }

  const trace = output.createImageData(width, height);
  for (let i = 0; i < counts.length; i += 3) {
    const p = (i / 3) * 4;
    const peak = Math.max(counts[i], counts[i + 1], counts[i + 2]);
    if (!peak) continue;

    // Compress the density range to retain fine detail in the shadows.
    for (let channel = 0; channel < 3; channel++) {
      trace.data[p + channel] = 36 + 219 * Math.sqrt(counts[i + channel] / peak);
    }
    trace.data[p + 3] = 255 * (1 - Math.exp(-0.4 * peak));
  }
  output.putImageData(trace, 0, 0);
}
