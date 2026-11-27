import { Engine } from "@babylonjs/core";
import createStartScene from "./createStartScene";
import createRunScene from "./createRunScene";
import {createCharacterController} from "./createCharacterController";
//import { ShowInspector } from "@babylonjs/inspector";
import './main.css';

const CanvasName = "renderCanvas";

const game = document.createElement("main");
game.className = "game-container";
document.body.appendChild(game);
const canvas = document.createElement("canvas");
canvas.id = CanvasName;
canvas.width = 800;
canvas.height = 400;
game.appendChild(canvas);
const engine = new Engine(canvas, true, {}, true);

async function main() {
  const startScene = await createStartScene(engine);
  createCharacterController(startScene);
  createRunScene(startScene);

  engine.resize();
  startScene.scene.render();
  window.addEventListener("resize", () => engine.resize());
  engine.runRenderLoop(() => {
    startScene.scene.render();
  });
}

void main().catch((error: unknown) => {
  console.error("Player04 failed to initialize:", error);
});