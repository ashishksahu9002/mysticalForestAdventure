import { Container, Sprite, Texture } from "pixi.js";

export function TitleView() {
  const titleContainer = new Container();
  titleContainer.name = "titleContainer";

  return {
    titleContainer,
  };
}
