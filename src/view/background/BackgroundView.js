import "pixi-spine";
import { Assets, Container, Sprite, Texture } from "pixi.js";
import { Spine } from "pixi-spine";
import { getSprite } from "../../core/DisplayUtil";

export function BackgroundView() {
  const backgroundContainer = new Container();
  backgroundContainer.name = "backgroundContainer";

  const mainBg = getSprite("mainBg");
  mainBg.scale.set(0.5);
  backgroundContainer.addChild(mainBg);

  const resource = Assets.get("/assets/spine/bigwin.json");

  if (resource && resource.spineData) {
    const bigWinAnim = new Spine(resource.spineData);
    bigWinAnim.x = 300;
    bigWinAnim.y = 300;

    // backgroundContainer.addChild(bigWinAnim);

    bigWinAnim.state.setAnimation(0, "01_appear_bigwin", false);
    bigWinAnim.state.addAnimation(0, "01_idle_bigwin", true, 0);
  } else {
    console.error("Spine data missing.");
  }

  return {
    backgroundContainer,
  };
}
