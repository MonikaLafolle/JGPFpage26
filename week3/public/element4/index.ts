import { Engine } from "@babylonjs/core";
import createStartScene from "./createStartScene";
import { createCharacterController } from "./createCharacterController";

const canvas = document.createElement("canvas");
canvas.id = "renderCanvas";
canvas.className = "background-canvas";
document.getElementById("3d")?.appendChild(canvas);

const engine = new Engine(canvas, true, { preserveDrawingBuffer: true, stencil: true }, true);

async function main(): Promise<void> {
  const office = await createStartScene(engine);
  createCharacterController(office);
  engine.runRenderLoop(() => office.scene.render());
  window.addEventListener("resize", () => engine.resize());
}

void main();
