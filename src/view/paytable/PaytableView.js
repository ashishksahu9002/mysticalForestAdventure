import { Container, Graphics, Sprite, Texture } from "pixi.js";
import { UIEventBus } from "../../core/UIEventBus";

export function PaytableView() {
  const paytableContainer = new Container();
  paytableContainer.name = "paytableContainer";
  paytableContainer.visible = false;

  const paytableBlanket = new Graphics();
  paytableBlanket.beginFill(0x000000, 0.7);
  paytableBlanket.drawRect(0, 0, 1920, 1080);
  paytableBlanket.endFill();
  paytableBlanket.name = "paytableBlanket";
  paytableBlanket.interactive = false;
  paytableContainer.addChild(paytableBlanket);

  const paytableBg = new Sprite(Texture.from("paytableBg"));
  paytableBg.name = "paytableBg";
  paytableBg.scale.set(0.5);
  paytableBg.anchor.set(0.5);
  paytableBg.x = 960;
  paytableBg.y = 460;
  paytableContainer.addChild(paytableBg);

  const titleTextures = {
    0: Texture.from("FREE_SPINS_text"),
    1: Texture.from("SYMBOLS_text"),
    2: Texture.from("SYMBOLS_text"),
    3: Texture.from("PAYLINES_Text"),
  };

  const titleSprite = new Sprite(titleTextures[0]);
  titleSprite.name = "titleSprite";
  titleSprite.scale.set(0.5);
  titleSprite.anchor.set(0.5);
  titleSprite.x = 960;
  titleSprite.y = 120;
  paytableContainer.addChild(titleSprite);

  const closeTextures = {
    closeIdle: Texture.from("close_Idle"),
    closeHover: Texture.from("close_Hover"),
    closePressed: Texture.from("close_Pressed"),
  };

  const closeButton = new Sprite(closeTextures.closeIdle);
  closeButton.name = "closeButton";
  closeButton.eventMode = "static";
  closeButton.x = 1480;
  closeButton.y = 120;
  closeButton.anchor.set(0.5);
  closeButton.scale.set(0.5);
  paytableContainer.addChild(closeButton);

  UIEventBus.addEventListener("OPEN_PAYTABLE", () => {
    paytableContainer.visible = true;
  });

  UIEventBus.addEventListener("CLOSE_PAYTABLE", () => {
    paytableContainer.visible = false;
  });

  closeButton.on("pointerover", () => {
    closeButton.texture = closeTextures.closeHover;
  });
  closeButton.on("pointerout", () => {
    closeButton.texture = closeTextures.closeIdle;
  });
  closeButton.on("pointerup", () => {
    closeButton.texture = closeTextures.closeIdle;
  });
  closeButton.on("pointerdown", () => {
    closeButton.texture = closeTextures.closePressed;
    UIEventBus.dispatchEvent(new Event("CLOSE_PAYTABLE"));
  });

  const paytableControlContainer = new Container();
  paytableControlContainer.name = "paytableControlContainer";
  paytableControlContainer.x = 960;
  paytableControlContainer.y = 830;
  paytableContainer.addChild(paytableControlContainer);

  const arrowTextures = {
    backIdle: Texture.from("back_arrow_Idle"),
    backHover: Texture.from("back_arrow_Hover"),
    backPressed: Texture.from("back_arrow_Pressed"),
    nextIdle: Texture.from("next_arrow_Idle"),
    nextHover: Texture.from("next_arrow_Hover"),
    nextPressed: Texture.from("next_arrow_Pressed"),
  };

  const backButton = new Sprite(arrowTextures.backIdle);
  backButton.name = "backButton";
  backButton.eventMode = "static";
  backButton.x = -200;
  backButton.anchor.set(0.5);
  backButton.scale.set(0.5);
  paytableControlContainer.addChild(backButton);

  const indicatorTexture = {
    indicatorEmpty: Texture.from("page_indicator_empty"),
    indicatorFill: Texture.from("page_indicator_fill"),
  };

  for (let i = 0; i < 4; i++) {
    const indicator = new Sprite(indicatorTexture.indicatorEmpty);
    indicator.name = "indicator_" + i + 1;
    indicator.x = 80 * i - 120;
    indicator.anchor.set(0.5);
    indicator.scale.set(0.5);
    paytableControlContainer.addChild(indicator);
  }

  const activeIndicator = new Sprite(indicatorTexture.indicatorFill);
  activeIndicator.name = "activeIndicator";
  activeIndicator.x = -120;
  activeIndicator.anchor.set(0.5);
  activeIndicator.scale.set(0.5);
  paytableControlContainer.addChild(activeIndicator);

  const nextButton = new Sprite(arrowTextures.nextIdle);
  nextButton.name = "nextButton";
  nextButton.eventMode = "static";
  nextButton.x = 200;
  nextButton.anchor.set(0.5);
  nextButton.scale.set(0.5);
  paytableControlContainer.addChild(nextButton);

  backButton.on("pointerover", () => {
    backButton.texture = arrowTextures.backHover;
  });
  backButton.on("pointerout", () => {
    backButton.texture = arrowTextures.backIdle;
  });
  backButton.on("pointerup", () => {
    backButton.texture = arrowTextures.backIdle;
  });
  nextButton.on("pointerover", () => {
    nextButton.texture = arrowTextures.nextHover;
  });
  nextButton.on("pointerout", () => {
    nextButton.texture = arrowTextures.nextIdle;
  });
  nextButton.on("pointerup", () => {
    nextButton.texture = arrowTextures.nextIdle;
  });

  const page_0 = new Container();
  page_0.name = "page_0";
  paytableContainer.addChild(page_0);

  const reel = new Sprite(Texture.from("3x3_reel"));
  reel.name = "reel";
  reel.anchor.set(0.5);
  reel.scale.set(0.5);
  reel.x = 1100;
  reel.y = 430;
  reel.scale.set(0.5);
  page_0.addChild(reel);

  const subheader = new Sprite(Texture.from("subheader"));
  subheader.name = "subheader";
  subheader.x = 1000;
  subheader.y = 185;
  subheader.anchor.set(0.5);
  subheader.scale.set(0.5);
  page_0.addChild(subheader);

  const description_text = new Sprite(Texture.from("description_text"));
  description_text.name = "description_text";
  description_text.x = 1050;
  description_text.y = 650;
  description_text.anchor.set(0.5);
  description_text.scale.set(0.5);
  page_0.addChild(description_text);

  const scatterSymbol = new Sprite(Texture.from("Scatter_symbol"));
  scatterSymbol.name = "scatterSymbol";
  scatterSymbol.x = 600;
  scatterSymbol.y = 400;
  scatterSymbol.anchor.set(0.5);
  scatterSymbol.scale.set(0.5);
  page_0.addChild(scatterSymbol);

  const page_1 = new Container();
  page_1.name = "page_1";
  paytableContainer.addChild(page_1);

  const symbols = new Sprite(Texture.from("symbols"));
  symbols.name = "symbols";
  symbols.anchor.set(0.5);
  symbols.scale.set(0.5);
  symbols.x = 960;
  symbols.y = 350;
  symbols.scale.set(0.5);
  page_1.addChild(symbols);

  const wild_description_text = new Sprite(
    Texture.from("wild_description_text"),
  );
  wild_description_text.name = "wild_description_text";
  wild_description_text.x = 550;
  wild_description_text.y = 580;
  wild_description_text.anchor.set(0.5);
  wild_description_text.scale.set(0.5);
  page_1.addChild(wild_description_text);

  const descriptopn_text3 = new Sprite(Texture.from("descriptopn_text3"));
  descriptopn_text3.name = "descriptopn_text3";
  descriptopn_text3.x = 1050;
  descriptopn_text3.y = 580;
  descriptopn_text3.anchor.set(0.5);
  descriptopn_text3.scale.set(0.35);
  page_1.addChild(descriptopn_text3);

  const page_2 = new Container();
  page_2.name = "page_2";
  paytableContainer.addChild(page_2);

  const royals = new Sprite(Texture.from("royals"));
  royals.name = "royals";
  royals.anchor.set(0.5);
  royals.scale.set(0.5);
  royals.x = 960;
  royals.y = 350;
  royals.scale.set(0.5);
  page_2.addChild(royals);

  const descriptopn_text2 = new Sprite(Texture.from("descriptopn_text3"));
  descriptopn_text2.name = "descriptopn_text2";
  descriptopn_text2.x = 960;
  descriptopn_text2.y = 580;
  descriptopn_text2.anchor.set(0.5);
  descriptopn_text2.scale.set(0.35);
  page_2.addChild(descriptopn_text2);

  const page_3 = new Container();
  page_3.name = "page_3";
  paytableContainer.addChild(page_3);

  const paylines = new Sprite(Texture.from("desktop_payline"));
  paylines.name = "paylines";
  paylines.anchor.set(0.5);
  paylines.scale.set(0.5);
  paylines.x = 960;
  paylines.y = 430;
  paylines.scale.set(0.5);
  page_3.addChild(paylines);

  const pages = {
    0: page_0,
    1: page_1,
    2: page_2,
    3: page_3,
  };

  let activePage = 0;

  setActiveIndicator(activePage);

  function setActiveIndicator(activePage) {
    activeIndicator.x = 80 * activePage - 120;
    Object.entries(pages).map(([key, val]) => {
      if (Number(key) === activePage) {
        val.visible = true;
        titleSprite.texture = titleTextures[activePage];
        if (activePage === 3) {
          titleSprite.scale.set(0.7);
        }
      } else {
        val.visible = false;
        titleSprite.scale.set(0.5);
      }
    });
  }

  backButton.on("pointerdown", () => {
    backButton.texture = arrowTextures.backPressed;
    if (activePage === 0) {
      activePage = 3;
    } else {
      activePage--;
    }
    setActiveIndicator(activePage);
  });

  nextButton.on("pointerdown", () => {
    nextButton.texture = arrowTextures.nextPressed;
    if (activePage === 3) {
      activePage = 0;
    } else {
      activePage++;
    }
    setActiveIndicator(activePage);
  });

  return {
    paytableContainer,
  };
}
