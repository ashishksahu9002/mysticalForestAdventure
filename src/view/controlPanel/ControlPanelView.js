import { Container, Sprite, Text, Texture } from "pixi.js";
import { UIEventBus } from "../../core/UIEventBus";

export function ControlPanelView() {
  const controlPanelContainer = new Container();
  controlPanelContainer.name = "controlPanelContainer";

  controlPanelContainer.x = 770;
  controlPanelContainer.y = 780;
  let balance = 1000;
  let betAmount = 10;
  let winAmount = 0;

  let tickerText = "Good Luck";

  const tickerPanelContainer = new Container();
  tickerPanelContainer.name = "tickerPanelContainer";
  tickerPanelContainer.x = 230;
  tickerPanelContainer.y = -70;
  controlPanelContainer.addChild(tickerPanelContainer);

  const tickerPanelFrame = new Sprite(Texture.from("woodframe"));
  tickerPanelFrame.anchor.set(0.5);
  tickerPanelFrame.name = "tickerPanelFrame";
  tickerPanelFrame.scale.set(2.1, 0.7);
  tickerPanelContainer.addChild(tickerPanelFrame);

  const tickerPanelValueText = new Text(`${tickerText}`, {
    fontFamily: "Arial",
    fontSize: 35,
    fill: 0xffffff,
    align: "left",
  });
  tickerPanelValueText.anchor.set(0.5);
  tickerPanelContainer.addChild(tickerPanelValueText);

  const balanceContainer = new Container();
  balanceContainer.name = "balanceContainer";
  controlPanelContainer.addChild(balanceContainer);

  const balanceFrame = new Sprite(Texture.from("woodframe"));
  balanceFrame.anchor.set(0.5);
  balanceFrame.name = "balanceFrame";
  balanceFrame.scale.set(0.5);
  balanceContainer.addChild(balanceFrame);

  const balanceLabel = new Sprite(Texture.from("Balance_Text"));
  balanceLabel.anchor.set(0.5);
  balanceLabel.scale.set(0.4);
  balanceLabel.y = -8;
  balanceLabel.name = "balanceLabel";
  balanceContainer.addChild(balanceLabel);

  const balanceValueText = new Text(`$ ${balance}`, {
    fontFamily: "Arial",
    fontSize: 13,
    fill: 0xffffff,
    align: "left",
  });
  balanceValueText.anchor.set(0.5);
  balanceValueText.y = 5;
  balanceContainer.addChild(balanceValueText);

  const winContainer = new Container();
  winContainer.x = 200;
  winContainer.name = "winContainer";
  controlPanelContainer.addChild(winContainer);

  const winFrame = new Sprite(Texture.from("woodframe"));
  winFrame.anchor.set(0.5);
  winFrame.name = "winFrame";
  winFrame.scale.set(0.5);
  winContainer.addChild(winFrame);

  const winLabel = new Sprite(Texture.from("Win_Text"));
  winLabel.anchor.set(0.5);
  winLabel.scale.set(0.4);
  winLabel.y = -8;
  winLabel.name = "winLabel";
  winContainer.addChild(winLabel);

  const winValueText = new Text(`$ ${winAmount}`, {
    fontFamily: "Arial",
    fontSize: 13,
    fill: 0xffffff,
    align: "left",
  });
  winValueText.anchor.set(0.5);
  winValueText.y = 5;
  winContainer.addChild(winValueText);

  const betContainer = new Container();
  betContainer.name = "betContainer";
  betContainer.x = 420;
  controlPanelContainer.addChild(betContainer);

  const betFrame = new Sprite(Texture.from("woodframe"));
  betFrame.anchor.set(0.5);
  betFrame.name = "betFrame";
  betFrame.scale.set(0.5);
  betContainer.addChild(betFrame);

  const betLabel = new Sprite(Texture.from("Bet_Text"));
  betLabel.anchor.set(0.5);
  betLabel.scale.set(0.4);
  betLabel.y = -8;
  betLabel.name = "betLabel";
  betContainer.addChild(betLabel);

  const betValueText = new Text(`$ ${betAmount}`, {
    fontFamily: "Arial",
    fontSize: 13,
    fill: 0xffffff,
    align: "left",
  });
  betValueText.anchor.set(0.5);
  betValueText.y = 5;
  betContainer.addChild(betValueText);

  const arrowTextures = {
    leftIdle: Texture.from("arrowLeft_Idle"),
    leftHover: Texture.from("arrowLeft_Hover"),
    leftPressed: Texture.from("arrowLeft_Pressed"),
    rightIdle: Texture.from("arrowRight_Idle"),
    rightHover: Texture.from("arrowRight_Hover"),
    rightPressed: Texture.from("arrowRight_Pressed"),
  };

  const decreaseBetButton = new Sprite(arrowTextures.leftIdle);
  decreaseBetButton.name = "DecreaseBetButton";
  decreaseBetButton.anchor.set(0.5);
  decreaseBetButton.scale.set(0.5);
  decreaseBetButton.eventMode = "static";
  decreaseBetButton.x = -85;
  betContainer.addChild(decreaseBetButton);

  const increaseBetButton = new Sprite(arrowTextures.rightIdle);
  increaseBetButton.name = "IncreaseBetButton";
  increaseBetButton.anchor.set(0.5);
  increaseBetButton.scale.set(0.5);
  increaseBetButton.eventMode = "static";
  increaseBetButton.x = 85;
  betContainer.addChild(increaseBetButton);

  decreaseBetButton.on("pointerover", () => {
    decreaseBetButton.texture = arrowTextures.leftHover;
  });
  decreaseBetButton.on("pointerout", () => {
    decreaseBetButton.texture = arrowTextures.leftIdle;
  });
  decreaseBetButton.on("pointerdown", () => {
    decreaseBetButton.texture = arrowTextures.leftPressed;
    if (betAmount > 1) {
      betAmount -= 1;
      betValueText.text = `$ ${betAmount}`;
    }
  });
  decreaseBetButton.on("pointerup", () => {
    decreaseBetButton.texture = arrowTextures.leftIdle;
  });

  increaseBetButton.on("pointerover", () => {
    increaseBetButton.texture = arrowTextures.rightHover;
  });
  increaseBetButton.on("pointerout", () => {
    increaseBetButton.texture = arrowTextures.rightIdle;
  });
  increaseBetButton.on("pointerdown", () => {
    increaseBetButton.texture = arrowTextures.rightPressed;
    if (betAmount < balance) {
      betAmount += 1;
      betValueText.text = `$ ${betAmount}`;
    }
  });
  increaseBetButton.on("pointerup", () => {
    increaseBetButton.texture = arrowTextures.rightIdle;
  });

  const spinBtntextures = {
    idle: Texture.from("spin_Idle"),
    hover: Texture.from("spin_Hover"),
    pressed: Texture.from("spin_Pressed"),
    disabled: Texture.from("spin_Disabled"),
  };

  const spinButton = new Sprite(spinBtntextures.idle);
  spinButton.name = "SpinButton";
  spinButton.eventMode = "static";
  spinButton.x = 585;
  spinButton.y = -25;
  spinButton.scale.set(0.5);
  spinButton.anchor.set(0.5);
  controlPanelContainer.addChild(spinButton);

  function disableSpinButton() {
    spinButton.texture = spinBtntextures.disabled;
    spinButton.eventMode = "none";
  }

  UIEventBus.addEventListener("ENABLE_SPIN_BTN", () => {
    enableSpinButton();
  });

  function enableSpinButton() {
    spinButton.texture = spinBtntextures.idle;
    spinButton.eventMode = "static";
  }

  spinButton.on("pointerover", () => {
    if (spinButton.eventMode === "static") {
      spinButton.texture = spinBtntextures.hover;
    }
  });

  spinButton.on("pointerout", () => {
    if (spinButton.eventMode === "static") {
      spinButton.texture = spinBtntextures.idle;
    }
  });

  spinButton.on("pointerdown", () => {
    if (balance >= betAmount) {
      spinButton.texture = spinBtntextures.pressed;
      // buttonSound.play(); // Play button click sound
      balance -= betAmount;
      balanceValueText.text = `$${balance}`;
      disableSpinButton();

      UIEventBus.dispatchEvent(new Event("SPIN"));
    } else {
      console.log("Insufficient balance");
    }
  });

  const infoTextures = {
    idle: Texture.from("info_Idle"),
    hover: Texture.from("info_Hover"),
    pressed: Texture.from("info_Pressed"),
  };

  const infoButton = new Sprite(infoTextures.idle);
  infoButton.name = "InfoButton";
  infoButton.eventMode = "static";
  infoButton.x = -130;
  infoButton.scale.set(0.5);
  infoButton.anchor.set(0.5);
  controlPanelContainer.addChild(infoButton);

  infoButton.on("pointerover", () => {
    infoButton.texture = infoTextures.hover;
  });

  infoButton.on("pointerout", () => {
    infoButton.texture = infoTextures.idle;
  });

  infoButton.on("pointerdown", () => {
    infoButton.texture = infoTextures.pressed;
    UIEventBus.dispatchEvent(new Event("OPEN_PAYTABLE"));
  });

  infoButton.on("pointerup", () => {
    infoButton.texture = infoTextures.idle;
  });

  return {
    controlPanelContainer,
  };
}
