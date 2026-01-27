import { Ticker, Texture, BlurFilter } from "pixi.js";
import { UIEventBus } from "../../core/UIEventBus";

const SPIN_SPEED = 30;
const SYMBOL_SIZE = 140;
const NUM_ROWS = 3;
let isSpinning = false;

export function MainGameViewModel(view) {
  UIEventBus.addEventListener("SPIN", () => {
    startSpin(view.reels);
  });
}

function startSpin(reels) {
  if (isSpinning) return;
  isSpinning = true;
  reels.forEach((reel, index) => {
    const blur = new BlurFilter();
    blur.blurX = 0;
    blur.blurY = 0;
    reel.filters = [blur];

    const startTime = Date.now();
    const duration = 2000 + index * 200;

    const ticker = Ticker.shared;

    const update = (delta) => {
      const now = Date.now();
      const phase = now - startTime;

      blur.blurY = Math.min(phase / 10, 15);

      reel.children.forEach((symbol) => {
        symbol.y += SPIN_SPEED * delta;

        if (symbol.y > (NUM_ROWS + 1) * SYMBOL_SIZE) {
          symbol.y -= (NUM_ROWS + 2) * SYMBOL_SIZE;

          const randomIdx = Math.floor(Math.random() * 11);
          symbol.texture = Texture.from(`symbol${randomIdx}`);
        }
      });

      if (phase > duration) {
        stopReel(reel, update, ticker);
      }
    };

    ticker.add(update);
  });
}

function stopReel(reel, updateFn, ticker) {
  ticker.remove(updateFn);
  reel.filters = [];

  reel.children.forEach((symbol, i) => {
    const targetY = (i - 1) * SYMBOL_SIZE + SYMBOL_SIZE / 2;
    symbol.y = targetY;
  });
  reel.stopped = true;
  checkAllStopped(reel);
}

function checkAllStopped(reel) {
  const reels = reel.parent.children;
  const allStopped = reels.every((r) => r.stopped);

  if (allStopped) {
    reels.forEach((r) => (r.stopped = false));
    isSpinning = false;
    UIEventBus.dispatchEvent(new Event("ENABLE_SPIN_BTN"));
  }
}
