// Northlight Curling entry point.
// The playable game is the self-contained page in game/index.html.
// Open that file in a browser (or serve this repository) to play:
// mouse aims and charges the throw, Left/Right add curl,
// S or mouse sweeps, four ends are scored, R restarts.

export const GAME_TITLE = "Northlight Curling";
export const GAME_PATH = "game/index.html";

export function mountGame(target: HTMLElement): HTMLIFrameElement {
  const frame = document.createElement("iframe");
  frame.src = GAME_PATH;
  frame.title = GAME_TITLE;
  frame.style.width = "100%";
  frame.style.height = "100%";
  frame.style.border = "0";
  target.appendChild(frame);
  return frame;
}

export default mountGame;
