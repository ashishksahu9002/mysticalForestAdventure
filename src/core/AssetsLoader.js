import { Assets } from "pixi.js";
import assetsConfig from "../config/loadAssets.json";

console.log("AssetsLoader executed");

const SPRITESHEET_BASE = "/assets/spritesheets/";
const SPINE_BASE = "/assets/spine/";

export function loadAssets(onProgress) {
  const spritesheetData = assetsConfig.desktop.spritesheet || [];
  const spineData = assetsConfig.desktop.spine || {};

  const spritesheets = spritesheetData.map(
    (sprite) => SPRITESHEET_BASE + sprite,
  );

  const spines = Object.entries(spineData).map(([key, file]) => ({
    alias: key,
    src: SPINE_BASE + file,
    data: { type: "spine" },
  }));

  Assets.add(spines);

  const assetsToLoad = [...spritesheets, ...spines.map((s) => s.alias)];

  return Assets.load(assetsToLoad);
}
