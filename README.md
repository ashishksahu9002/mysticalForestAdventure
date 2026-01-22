# Mystical Forest Adventure

A modular, event-driven slot machine game built with **PixiJS** and **GSAP**. This project demonstrates a decoupled architecture separating visual layout (Views) from game logic (ViewModels).

## 🚀 Features

* **Decoupled Architecture**: Clean separation between UI rendering and business logic.
* **Dynamic Reel System**: 5-reel, 3-row configuration with infinite scrolling and blur effects.
* **Centralized Event Bus**: Uses `UIEventBus` for cross-component communication (Spin, Paytable, Balance updates).
* **Interactive UI**: Functional control panel with bet adjustment, win displays, and state-aware buttons.
* **Multi-Page Paytable**: A structured information system with page navigation and indicators.
* **Asset Management**: Efficient loading of spritesheets and textures via a configuration-driven loader.
* **Smooth Animations**: GSAP-powered preloader and PixiJS Ticker-based reel physics.

---

## 📂 Architecture Overview

The project follows a **View-ViewModel (VM)** pattern to ensure scalability:

* **Views**: Responsible for creating `Pixi.Container`, `Sprite`, and `Text` objects.
* **ViewModels**: Listen to the `UIEventBus` and manage state changes, animations, and data logic.
* **Facade**: The `AppFacade` acts as the single entry point to initialize the application and boot the core views.

---

## 🛠 Project Structure

```text
├── src/
│   ├── app/
│   │   ├── AppFacade.js          # App initialization & Stage setup
│   │   └── CreatePrimaryViews.js # View orchestration
│   ├── core/
│   │   ├── AssetsLoader.js       # Asset loading logic
│   │   └── UIEventBus.js         # Event-driven communication hub
│   ├── view/
│   │   ├── background/           # Static background elements
│   │   ├── controlPanel/         # Buttons, Balance, and Bet logic
│   │   ├── mainGame/             # Reel containers and Spin ViewModel
│   │   ├── paytable/             # Info overlay and navigation
│   │   └── preloader/            # Loading bar and start screen
│   └── main.js                   # Application bootstrap
```
## ⚙️ Core Logic
**Reel Spinning Mechanism**: 
The reels use a "Looping Buffer" technique. When a symbol moves below the visible area, it is immediately moved back to the top and assigned a random new texture, creating a seamless spin.

**Communication Flow**:
* User Input: Player clicks 'Spin' in **ControlPanelView**.
* Dispatch: **UIEventBus** dispatches a **SPIN** event.
* Action: **MainGameViewModel** receives the event and starts the Ticker animation.
* Feedback: Once the spin duration ends, **MainGameViewModel** dispatches **ENABLE_SPIN_BTN** to unlock the UI.

## 🚀 Getting Started
### Prerequisites
* Node.js (v16+)
* PixiJS v7/v8
* GSAP

### Installation
1. **Clone the repository**
2. **Install dependencies**:
```
Bash
npm install pixi.js gsap
```
3. **Configure Assets**: Place your spritesheets in **public/assets/spritesheets/** and update **src/config/loadAssets.json**.

4. **Run**:
```
Bash
npm run dev
```

## 📝 Component Details

| Component | Responsibility  |
| ------------- |:-------------:|
| AppFacade      | Manages PIXI.Application lifecycle and window resizing.      |
| ControlPanel      | Handles betAmount state and pointer interactions for game buttons.    |
| MainGame      | Manages the ReelStripContainer and applies BlurFilter during motion.    |
| Paytable      | Uses a visibility toggle and page index to show game rules.    |
| Preloader      | Uses GSAP to mask the loading bar and transitions to the game on click.    |
