import { loadAssets } from "../../core/AssetsLoader";

export function PreloaderViewModel(view, { onComplete } = {}) {
  loadAssets((progress) => {
    view.updateProgress(progress);
  }).then(() => {
    console.log("Assets loaded");
    onComplete?.();
  });
  return {};
}
