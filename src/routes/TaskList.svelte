<script>
	import { createEventDispatcher } from "svelte";

	export let todos = [];

	const dispatch = createEventDispatcher();

	function select(todo) {
		dispatch("selectTodo", todo);
	}

</script>

<section class="list">

	{#if todos.length === 0}
		<p>No tasks available</p>
	{:else}
		{#each todos as todo}
			<div class="item">
				<button class="content" on:click={() => select(todo)}>
					<h3>{todo.taskName}</h3>
					<p>Deadline: {todo.deadline}</p>
				</button>

			
			</div>
		{/each}
	{/if}
</section>

<style>
	.item {
		display: flex;
		padding: 10px;
		border: 1px solid #ccc;
		border-radius: 8px;
		margin-bottom: 10px;
        gap: 20px;
	}
    .content{
        width: 100%;
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap:20px;
        border: none;
        outline: none;
        background-color: white;
        cursor: pointer;
    }

	
</style>
