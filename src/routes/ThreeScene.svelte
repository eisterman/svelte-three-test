<script lang="ts">
  import { onMount, setContext } from 'svelte';
  import * as THREE from 'three';
  import { threeStore } from '$lib/data.svelte';
  import ThreeCube from './ThreeCube.svelte';

  let canvas: HTMLCanvasElement;

  onMount(() => {
    const scene = new THREE.Scene();
    setContext('three-scene', scene);
    const camera = new THREE.PerspectiveCamera( 75, window.innerWidth / window.innerHeight, 0.1, 1000 );

    const renderer = new THREE.WebGLRenderer({canvas});
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);

    camera.position.z = 5;

    const doRender = () => {
      renderer.render(scene, camera);
    }
    setContext('three-dorender', doRender);
    doRender();
  })
</script>

<canvas class="h-full w-full" bind:this={canvas}>
  {#each threeStore.cubes as cube, index (index)}
    <ThreeCube cube={cube}/>
  {/each}
</canvas>