import { BackgroundView } from "../view/background/BackgroundView";
import { ControlPanelView } from "../view/controlPanel/ControlPanelView";
import { MainGameView } from "../view/mainGame/MainGameView";
import { MainGameViewModel } from "../view/mainGame/MainGameViewModel";
import { PaytableView } from "../view/paytable/PaytableView";
import { PreloaderView } from "../view/preloader/PreloaderView";
import { PreloaderViewModel } from "../view/preloader/PreloaderViewModel";

export function createPrimaryViews(rootContainer) {
  createBackgroundView(rootContainer);
  // createView(rootContainer)
  createMainGameView(rootContainer);
  createControlPanelView(rootContainer);
  createPaytableView(rootContainer);
  createPreloaderView(rootContainer);
}

function createPreloaderView(rootContainer) {
  const view = PreloaderView();
  PreloaderViewModel(view);
  rootContainer.addChild(view.preloaderContainer);
}

function createBackgroundView(rootContainer) {
  const view = BackgroundView();
  rootContainer.addChild(view.backgroundContainer);
}

function createControlPanelView(rootContainer) {
  const view = ControlPanelView();
  rootContainer.addChild(view.controlPanelContainer);
}

function createMainGameView(rootContainer) {
  const view = MainGameView();
  rootContainer.addChild(view.mainGameContainer);
  MainGameViewModel(view);
}

function createPaytableView(rootContainer) {
  const view = PaytableView();
  rootContainer.addChild(view.paytableContainer);
}
