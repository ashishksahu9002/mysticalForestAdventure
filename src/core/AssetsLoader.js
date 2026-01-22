import { Assets } from "pixi.js";
import assetsConfig from "../config/loadAssets.json";

const SPRITESHEET_BASE = "/assets/spritesheets/";

export function loadAssets(onProgress) {
  const spritesheetData = assetsConfig.desktop.spritesheet || [];

  const spritesheets = spritesheetData.map(
    (sprite) => SPRITESHEET_BASE + sprite,
  );

  const assetsToLoad = [...spritesheets];

  return Assets.load(assetsToLoad);
}
