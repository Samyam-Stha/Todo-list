<!-- {<script>
	import { createEventDispatcher } from "svelte";

	export let todos = [];

	const dispatch = createEventDispatcher();

	function select(todo) {
		dispatch("selectTodo", todo);
	}

	
	$: pendingTodos = todos.filter(t => t.status !== "Complete");
	$: completeTodos = todos.filter(t => t.status === "Complete");
</script>

<section class="list-container">

	<div class="container pending-container">
		<h2>Pending Tasks</h2>
		{#if pendingTodos.length === 0}
			<p>No pending tasks</p>
		{:else}
			{#each pendingTodos as todo}
				<div class="item">
					<button class="content" on:click={() => select(todo)}>
						<div>
							<h3>{todo.taskName}</h3>
							<p>Deadline: {todo.deadline}</p>
						</div>
						<div class="status pending">Pending</div>
					</button>
				</div>
			{/each}
		{/if}
	</div>
<br>
	<div class="container complete-container">
		<h2>Completed Tasks</h2>
		{#if completeTodos.length === 0}
			<p>No completed tasks</p>
		{:else}
			{#each completeTodos as todo}
				<div class="item">
					<button class="content" on:click={() => select(todo)}>
						<div>
							<h3>{todo.taskName}</h3>
							<p>Deadline: {todo.deadline}</p>
						</div>
						<div class="status complete">Complete</div>
					</button>
				</div>
			{/each}
		{/if}
	</div>

</section>

<style>
	.list-container {
		display: flex;
		gap: 20px;
        flex-direction:column;
	}

	.container {
		flex: 1;
		background: #f6f6f6;
		padding: 15px;
		border-radius: 10px;
	}

	.item {
		display: flex;
		padding: 10px;
		border: 1px solid #ccc;
		border-radius: 8px;
		margin-bottom: 10px;
	}

	.content {
		width: 100%;
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 20px;
		border: none;
		outline: none;
		background-color: white;
		cursor: pointer;
	}

	.status {
		padding: 4px 8px;
		border-radius: 5px;
		color: white;
		font-weight: bold;
		font-size: 0.8rem;
		text-align: center;
	}

	.status.pending {
		background-color: orange;
	}

	.status.complete {
		background-color: green;
	}
</style>
} -->

<script>

	import {tryTodo, selectedTodoId} from './stores.js'


	function select(todo) {
		selectedTodoId.set(todo.id);
			console.log($selectedTodoId)
	}
	$: pendingTodos = $tryTodo.filter(t => t.status !== "Complete");
	$: completeTodos = $tryTodo.filter(t => t.status === "Complete");


	console.log(completeTodos)
</script>

<section class="list-container">

	<div class="container pending-container">
		<h2>Pending Tasks</h2>
		{#if pendingTodos.length === 0}
			<p>No pending tasks</p>
		{:else}
			{#each pendingTodos as todo}
				<div class="item">
					<button class="content" on:click={() => select(todo)}>
						<div>
							<h3>{todo.taskName}</h3>
							<p>Deadline: {todo.deadline}</p>
						</div>
						<div class="status pending">Pending</div>
					</button>
				</div>
			{/each}
		{/if}
	</div>
<br>
	<div class="container complete-container">
		<h2>Completed Tasks</h2>
		{#if completeTodos.length === 0}
			<p>No completed tasks</p>
		{:else}
			{#each completeTodos as todo}
				<div class="item">
					<button class="content" on:click={() => select(todo)}>
						<div>
							<h3>{todo.taskName}</h3>
							<p>Deadline: {todo.deadline}</p>
						</div>
						<div class="status complete">Complete</div>
					</button>
				</div>
			{/each}
		{/if}
	</div>

</section>

<style>
	.list-container {
		display: flex;
		gap: 20px;
        flex-direction:column;
	}

	.container {
		flex: 1;
		background: #f6f6f6;
		padding: 15px;
		border-radius: 10px;
	}

	.item {
		display: flex;
		padding: 10px;
		border: 1px solid #ccc;
		border-radius: 8px;
		margin-bottom: 10px;
	}

	.content {
		width: 100%;
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 20px;
		border: none;
		outline: none;
		background-color: white;
		cursor: pointer;
	}

	.status {
		padding: 4px 8px;
		border-radius: 5px;
		color: white;
		font-weight: bold;
		font-size: 0.8rem;
		text-align: center;
	}

	.status.pending {
		background-color: orange;
	}

	.status.complete {
		background-color: green;
	}
</style>
