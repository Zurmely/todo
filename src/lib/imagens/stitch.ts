/** Stitch two canvases horizontally or vertically. */

export function stitchCanvases(
  a: HTMLCanvasElement,
  b: HTMLCanvasElement,
  direction: "horizontal" | "vertical",
): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  if (direction === "horizontal") {
    canvas.width = a.width + b.width;
    canvas.height = Math.max(a.height, b.height);
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(a, 0, 0);
    ctx.drawImage(b, a.width, 0);
  } else {
    canvas.width = Math.max(a.width, b.width);
    canvas.height = a.height + b.height;
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(a, 0, 0);
    ctx.drawImage(b, 0, a.height);
  }
  return canvas;
}