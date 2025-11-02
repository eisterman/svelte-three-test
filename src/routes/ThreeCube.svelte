<script lang="ts">
  import { onMount, getContext } from 'svelte';
  import * as THREE from 'three';
  import type { Cube } from '$lib/data.svelte';

  interface Props {
    cube: Cube
  }

  let {cube}: Props = $props();

  onMount(() => {
    const scene: THREE.Scene = getContext('three-scene');
    const geometry = new THREE.BoxGeometry( 1, 1, 1 );
    const material = new THREE.MeshBasicMaterial( { color: 0x00ff00 } );
    const cubeMesh = new THREE.Mesh( geometry, material );
    scene.add( cubeMesh );
    $effect(() => {
      cubeMesh.position.set(cube.position[0], cube.position[1], cube.position[2]);
    })
    return () => {
      scene.remove(cubeMesh);
    }
  })


</script>