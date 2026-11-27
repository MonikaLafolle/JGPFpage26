import {
  AnimationGroup,
  ArcRotateCamera,
  Camera,
  HemisphericLight,
  Mesh,
  PhysicsAggregate,
  Scene,
  TransformNode,
} from "@babylonjs/core";

export interface SceneData {
  scene: Scene;
  light?: HemisphericLight;
  ground?: PhysicsAggregate;
  camera?: Camera;
  box1?: PhysicsAggregate;
  box2?: PhysicsAggregate;
  farmer?: TransformNode;
  farmerIdleAnimation?: AnimationGroup;
  farmerWalkAnimation?: AnimationGroup;
}

export interface OfficeTarget {
  id: string;
  mesh: Mesh;
  title: string;
  description: string;
  section: "desk" | "evidence" | "archive" | "door";
  clue?: {
    id: string;
    title: string;
    text: string;
  };
  action?: "case-file" | "smoke" | "opinion" | "past-cases" | "village";
}

export interface OfficeData {
  scene: Scene;
  camera: ArcRotateCamera;
  targets: OfficeTarget[];
}
