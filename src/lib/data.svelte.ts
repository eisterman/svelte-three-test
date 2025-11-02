import { type Euler } from 'three';

export type Cube = {
  position: [x: number, y: number, z: number];
  rotation: Euler;
};

export const threeStore = $state({
  cubes: [] as Cube[],
});
