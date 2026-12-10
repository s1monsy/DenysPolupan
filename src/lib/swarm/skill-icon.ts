export const skillIconSprite = "/images/skill-icons.svg";

let sprite: Promise<Document> | undefined;
const icons = new Map<string, Promise<HTMLImageElement | null>>();

function loadSprite() {
  sprite ??= fetch(skillIconSprite)
    .then((response) => {
      if (!response.ok) throw new Error(`Could not load skill icons (${response.status})`);
      return response.text();
    })
    .then((markup) => new DOMParser().parseFromString(markup, "image/svg+xml"));
  return sprite;
}

export function loadSwarmSkillIcon(id: string) {
  let icon = icons.get(id);
  if (!icon) {
    icon = loadSprite().then(async (document) => {
      const symbol = document.getElementById(id);
      const viewBox = symbol?.getAttribute("viewBox");
      if (!symbol || !viewBox) return null;

      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="${viewBox}">${symbol.innerHTML}</svg>`;
      const image = new Image();
      image.src = `data:image/svg+xml,${encodeURIComponent(svg)}`;
      await image.decode();
      return image;
    }).catch(() => {
      sprite = undefined;
      icons.delete(id);
      return null;
    });
    icons.set(id, icon);
  }
  return icon;
}
