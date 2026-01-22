import gsap from "gsap";
import { Container, Graphics, Sprite, Text, Texture, Ticker } from "pixi.js";

export function PreloaderView() {
  const preloaderContainer = new Container();
  preloaderContainer.name = "preloaderContainer";

  const preloaderBackground = new Sprite(Texture.from("preloaderBackground"));
  console.log(window.innerHeight, window.innerWidth);
  preloaderBackground.name = "preloaderBackground";
  preloaderContainer.addChild(preloaderBackground);

  const preloaderGameLogo = new Sprite(Texture.from("preloaderGameLogo"));
  preloaderGameLogo.x = 960;
  preloaderGameLogo.y = 250;
  preloaderGameLogo.anchor.set(0.5);
  preloaderGameLogo.scale.set(0.6);
  preloaderGameLogo.name = "preloaderGameLogo";
  preloaderContainer.addChild(preloaderGameLogo);

  const loadingContainer = new Container();
  loadingContainer.x = 480;
  loadingContainer.y = 490;
  loadingContainer.name = "loadingContainer";
  preloaderContainer.addChild(loadingContainer);

  const fillContainer = new Container();
  fillContainer.name = "fillContainer";
  loadingContainer.addChild(fillContainer);

  const loadingBarEmpty = new Sprite(Texture.from("loadingBarEmpty"));
  loadingBarEmpty.name = "loadingBarEmpty";
  fillContainer.addChild(loadingBarEmpty);
  const loadingBarFill = new Sprite(Texture.from("loadingBarFill"));
  loadingBarFill.name = "loadingBarFill";
  fillContainer.addChild(loadingBarFill);
  const loadingBarDesign = new Sprite(Texture.from("loadingBarDesign"));
  loadingBarDesign.name = "loadingBarDesign";
  fillContainer.addChild(loadingBarDesign);

  const fillMask = new Graphics();
  fillMask.name = "fillMask";
  fillMask.beginFill(0xffffff);
  fillMask.drawRect(0, 0, loadingBarFill.width, loadingBarFill.height);
  fillMask.x = -loadingBarFill.width;
  fillMask.endFill();

  fillContainer.addChild(fillMask);
  loadingBarFill.mask = fillMask;

  const loadingText = new Sprite(Texture.from("loadingText"));
  loadingText.name = "loadingText";
  loadingText.x = 440;
  loadingText.y = 100;
  loadingContainer.addChild(loadingText);

  const continueText = new Text("CLICK ANYWHERE TO CONTINUE", {
    fill: 0xffffff,
    fontSize: 32,
    fontFamily: "Arial",
  });
  continueText.name = "continueText";
  continueText.x = 490;
  continueText.y = 110;
  continueText.anchor.set(0.5);
  continueText.visible = false;
  loadingContainer.addChild(continueText);

  let progressTween = null;
  function updateProgress() {
    const targetX = 0;

    progressTween?.kill();
    progressTween = gsap.to(fillMask, {
      x: targetX,
      duration: 1,
      ease: "power2.out",
      onComplete: () => {
        loadingText.visible = false;
        continueText.visible = true;
        animateContinueText();
      },
    });
  }

  updateProgress();

  let continueTween = null;
  function animateContinueText() {
    continueTween?.kill();
    continueTween = gsap.to(continueText.scale, {
      x: 1.2,
      duration: 1,
      yoyo: true,
      repeat: -1,
    });
  }

  preloaderContainer.eventMode = "static";
  preloaderContainer.on("pointerdown", () => {
    continueTween?.kill();
    progressTween?.kill();
    preloaderContainer.visible = false;
    preloaderContainer.eventMode = "noneF";
  });
  return {
    preloaderContainer,
  };
}
