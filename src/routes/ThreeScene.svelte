<script lang="ts">
  import { onMount, setContext } from 'svelte';
  import * as THREE from 'three';
  import { threeStore } from '$lib/data.svelte';
  import ThreeCube from './ThreeCube.svelte';
  import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

  let canvas: HTMLCanvasElement;

  onMount(() => {
    const scene = new THREE.Scene();
    setContext('three-scene', scene);
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000,
    );

    const renderer = new THREE.WebGLRenderer({ canvas });
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);
    renderer.setAnimationLoop(animate);

    const controls = new OrbitControls(camera, canvas);

    camera.position.z = 5;
    controls.update();

    function animate() {
      controls.update();
      renderer.render(scene, camera);
    }
  });
</script>

<canvas class="h-full w-full" bind:this={canvas}>
  {#each threeStore.cubes as cube, index (index)}
    <ThreeCube {cube} />
  {/each}
</canvas>
