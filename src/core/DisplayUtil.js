import { Sprite, Texture } from "pixi.js";

export const getSprite = (tempName) => {
  const sprite = new Sprite(Texture.from(tempName));
  sprite.name = tempName;
  return sprite;
};
