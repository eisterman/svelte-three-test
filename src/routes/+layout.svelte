<script lang="ts">
  import '../app.css';
  import favicon from '$lib/assets/favicon.svg';

  let { children } = $props();
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
</svelte:head>

<div class="flex flex-col h-full w-full">
  <div class="navbar bg-base-100 shadow-md">
    <button class="btn btn-ghost text-xl">daisyUI</button>
  </div>
  <div class="grow">
    {@render children()}
  </div>
</div>
