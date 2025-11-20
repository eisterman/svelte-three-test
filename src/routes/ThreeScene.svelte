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
    // Enable shadow map to match sample code behavior
    renderer.shadowMap.enabled = true;
    // Color management and tone mapping to avoid over-saturation
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;
    renderer.setAnimationLoop(animate);

    const controls = new OrbitControls(camera, canvas);

    // Lighting equivalent to the provided sample:
    // Hemisphere light (sky, ground)
    const hemiLight = new THREE.HemisphereLight(0x555555, 0xffffff, 0.7);
    scene.add(hemiLight);

    // Directional light with shadows
    const directionalLight = new THREE.DirectionalLight(0xffffff, 2);
    directionalLight.position.set(0, 12.5, 12.5);
    directionalLight.castShadow = true;
    directionalLight.shadow.radius = 3;

    directionalLight.shadow.mapSize.width = 1024;
    directionalLight.shadow.mapSize.height = 1024;
    // Configure the shadow camera volume
    const size = 10;
    directionalLight.shadow.camera.left = -size;
    directionalLight.shadow.camera.right = size;
    directionalLight.shadow.camera.top = size;
    directionalLight.shadow.camera.bottom = -size;
    directionalLight.shadow.camera.near = 1;
    directionalLight.shadow.camera.far = 50;
    scene.add(directionalLight);

    // Note: For visible shadows, meshes must set castShadow/receiveShadow accordingly.

    // Base plane (ground) to receive shadows
    // Using a large plane rotated to lie flat on the XZ plane
    const planeSize = 50;
    const planeGeo = new THREE.PlaneGeometry(planeSize, planeSize);
    const planeMat = new THREE.MeshStandardMaterial({
      color: 0x888888,
      roughness: 1,
      metalness: 0,
    });
    const ground = new THREE.Mesh(planeGeo, planeMat);
    ground.rotation.x = -Math.PI / 2; // make the plane horizontal (normal up)
    ground.position.y = -0.5; // slightly below origin to avoid z-fighting with objects at y=0
    ground.receiveShadow = true; // receive shadows from other meshes
    scene.add(ground);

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
