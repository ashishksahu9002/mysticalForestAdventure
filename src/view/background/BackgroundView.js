import { Container, Sprite, Texture } from "pixi.js";

export function BackgroundView() {
  const backgroundContainer = new Container();
  backgroundContainer.name = "backgroundContainer";

  const mainBg = new Sprite(Texture.from("mainBg"));
  console.log(window.innerHeight, window.innerWidth);
  mainBg.name = "mainBg";
  mainBg.scale.set(0.5)
  backgroundContainer.addChild(mainBg);

  return {
    backgroundContainer,
  };
}
