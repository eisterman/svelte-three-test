<script lang="ts">
  import { threeStore } from '$lib/data.svelte';
  import * as THREE from 'three';

  function addCube() {
    threeStore.cubes.push({ position: [0, 0, 0], rotation: new THREE.Euler() });
  }
</script>

<div class="w-1/5 h-full border-4 border-red-400">
  <button class="btn btn-success" onclick={addCube}>Add Cube</button>
  <ul>
    {#each threeStore.cubes as cube, index (index)}
      <li class="border-2 border-black my-2 flex flex-col gap-2">
        <p>Cube {index}</p>
        <label class="input">
          <span class="label">X</span>
          <input bind:value={cube.position[0]} type="number" />
        </label>
        <label class="input">
          <span class="label">Y</span>
          <input bind:value={cube.position[1]} type="number" />
        </label>
        <label class="input">
          <span class="label">Z</span>
          <input bind:value={cube.position[2]} type="number" />
        </label>
      </li>
    {/each}
  </ul>
</div>
