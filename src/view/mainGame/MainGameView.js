import { Container, Graphics, Sprite, Texture } from "pixi.js";
import { getSprite } from "../../core/DisplayUtil";

const REEL_WIDTH = 100;
const REEL_HEIGHT = 300;
const SYMBOL_SIZE = 140;
const NUM_REELS = 5;
const NUM_ROWS = 3;
const SYMBOL_COUNT = 11;

export function MainGameView() {
  const mainGameContainer = new Container();
  mainGameContainer.name = "mainGameContainer";

  const reelContainer = new Container();
  reelContainer.name = "ReelContainer";
  reelContainer.x = 460;
  reelContainer.y = 110;
  mainGameContainer.addChild(reelContainer);

  const reelFrame = getSprite("reelFrame");
  reelFrame.scale.set(0.65, 0.7);
  reelContainer.addChild(reelFrame);

  const gameLogo = getSprite("mainGameLogo");
  gameLogo.scale.set(0.7);
  gameLogo.x = 355;
  reelContainer.addChild(gameLogo);

  const reels = [];

  const reelStripContainer = new Container();
  reelStripContainer.name = "ReelStripContainer";
  reelStripContainer.x = 185;
  reelStripContainer.y = 5;
  reelContainer.addChild(reelStripContainer);

  for (let i = 0; i < NUM_REELS; i++) {
    const reel = new Container();
    reel.name = `Reel${i}`;
    reel.x = i * (REEL_WIDTH + 50);
    reel.y = -10;
    reelStripContainer.addChild(reel);
    reels.push(reel);

    // Add random symbols to each reel using spritesheet
    for (let j = 0; j < NUM_ROWS + 2; j++) {
      const symbolIndex = Math.floor(Math.random() * 11);
      const symbol = Sprite.from(`symbol${symbolIndex}`);

      symbol.anchor.set(0.5);
      symbol.name = `Symbol${i}_${j}`;
      symbol.width = SYMBOL_SIZE;
      symbol.height = SYMBOL_SIZE;

      symbol.y = j * SYMBOL_SIZE + SYMBOL_SIZE / 2;
      symbol.x = REEL_WIDTH / 2;
      reel.addChild(symbol);
    }
  }

  const fillMask = new Graphics();
  fillMask.name = "fillMask";
  fillMask.beginFill(0xffffff);
  fillMask.drawRect(0, 0, reelStripContainer.width, 425);
  fillMask.x = 165;
  fillMask.y = 132;
  fillMask.endFill();

  reelContainer.addChild(fillMask);
  reelStripContainer.mask = fillMask;

  return {
    mainGameContainer,
    reels
  };
}
