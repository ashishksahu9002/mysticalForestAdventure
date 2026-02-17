import { Application, Container } from "pixi.js";
import { loadAssets } from "../core/AssetsLoader";
import { createPrimaryViews } from "./CreatePrimaryViews";

export function createAppFacade() {
  const app = new Application({
    resizeTo: window,
    backgroundColor: 0x000000,
    resolution: window.devicePixelRatio || 1,
    autoDensity: true,
  });

  document.body.appendChild(app.view);
  globalThis.__PIXI_APP__ = app;

  // console.log("FPS : ",app.ticker.FPS);

  const rootContainer = new Container();
  rootContainer.name = "rootContainer";
  app.stage.addChild(rootContainer);

  function start() {
    loadAssets().then(() => {
      createPrimaryViews(rootContainer)
    });
  }

  return { start };
}
