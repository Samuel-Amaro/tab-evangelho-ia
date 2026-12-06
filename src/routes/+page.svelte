<script lang="ts">
	import confetti from 'canvas-confetti';

	$effect(() => {
		void confetti({ particleCount: 150, spread: 90, origin: { y: 0.6 } });
	});
</script>

<svelte:head>
	<title>Quebrada de propósito | tabevangelho</title>
</svelte:head>

<main>
	<h1>Quebrada de propósito</h1>
	<p>
		Estamos neste momento construindo o tabevangelho, um lugar para quem é cristão e gosta de
		consumir e precisa de conteúdo com valores concretos.
	</p>
</main>

<style>
	main {
		min-height: 100vh;
		display: grid;
		place-content: center;
		gap: 1rem;
		padding: 1rem;
		text-align: center;
		font-family: system-ui, sans-serif;
	}

	p {
		max-width: 40rem;
		font-size: 1.25rem;
		line-height: 1.5;
	}
</style>
