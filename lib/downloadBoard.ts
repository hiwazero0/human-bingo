const EXPORT_WIDTH = 2048;
const FILE_NAME = "human-bingo-board.png";

/** Every iOS browser is WebKit, as is Safari on macOS. */
function isWebKit(): boolean {
  const agent = navigator.userAgent;
  return /AppleWebKit/.test(agent) && !/Chrome|Chromium|Android/.test(agent);
}

/** Renders the element to a PNG and saves it to the device. */
export async function downloadBoard(element: HTMLElement): Promise<void> {
  const { toBlob } = await import("html-to-image");
  const render = () =>
    toBlob(element, {
      pixelRatio: EXPORT_WIDTH / element.offsetWidth,
      backgroundColor: "#FFFAF2",
      skipFonts: true, // Only system fonts are used.
    });

  // WebKit can paint the first renders before the embedded photos are decoded,
  // leaving blank squares, so warm it up first.
  if (isWebKit()) {
    await render();
    await render();
  }

  const blob = await render();
  if (!blob) throw new Error("The board image could not be created.");

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = FILE_NAME;
  document.body.appendChild(link);
  link.click();
  link.remove();
  // Safari reads the blob after click() returns.
  window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
}
