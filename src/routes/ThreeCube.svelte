<script lang="ts">
  import { onMount, getContext } from 'svelte';
  import * as THREE from 'three';
  import type { Cube } from '$lib/data.svelte';

  interface Props {
    cube: Cube;
  }

  let { cube }: Props = $props();

  onMount(() => {
    const scene: THREE.Scene = getContext('three-scene');
    const geometry = new THREE.BoxGeometry(1, 1, 1);
    // Use a physically-based material so it responds to lights and doesn't look over-saturated
    const material = new THREE.MeshStandardMaterial({
      color: 0x00ff00,
      roughness: 0.8,
      metalness: 0.0,
    });
    const cubeMesh = new THREE.Mesh(geometry, material);
    cubeMesh.castShadow = true;
    // Optionally receive shadows if you want self-shadowing when close to ground
    // cubeMesh.receiveShadow = true;
    scene.add(cubeMesh);
    $effect(() => {
      cubeMesh.position.set(cube.position[0], cube.position[1], cube.position[2]);
    });
    return () => {
      scene.remove(cubeMesh);
      geometry.dispose();
      material.dispose();
    };
  });
</script>
