/** Save text as a download. Never uploads. */
export function downloadText(content: string, filename: string, mime = "text/plain"): void {
  downloadBlob(filename, new Blob([content], { type: mime }));
}

/** Save a Blob with a filename. Never uploads. */
export function downloadBlob(filename: string, blob: Blob): void {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.rel = "noopener";
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}
