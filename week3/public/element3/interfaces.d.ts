import 
{
  AnimationGroup,
  Scene,
  Mesh,
  HemisphericLight,
  ArcRotateCamera,
  PhysicsAggregate,
  TransformNode,
  Vector3,
} from "@babylonjs/core";

export interface EvidenceClue {
  id: string;
  title: string;
  description: string;
  mesh: Mesh;
  marker: Mesh;
  collected: boolean;
}

export interface GangMember {
  body: Mesh;
  head: Mesh;
  health: number;
  shotCooldown: number;
}

export interface SceneData {
  scene: Scene;
  light?: HemisphericLight;
  ground?: Mesh;
  groundPhysics?: PhysicsAggregate;
  boundaries?: PhysicsAggregate[];
  camera?: ArcRotateCamera;
  box1?: Mesh;
  box2?: Mesh;
  farmer?: TransformNode;
  farmerIdleAnimation?: AnimationGroup;
  farmerWalkAnimation?: AnimationGroup;
  playerStartPosition?: Vector3;
  evidence: EvidenceClue[];
  gang: GangMember[];
  ambushStarted: boolean;
  ambushPaused?: boolean;
  defeated: boolean;
  fpsCombat?: {
    shoot: () => void;
    reload: () => void;
    status: () => string;
    introText: string;
    isPaused: () => boolean;
    resume: () => void;
    update: (playerPosition: Vector3, respawn: () => void) => void;
  };
}