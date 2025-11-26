<script>
	import { createEventDispatcher } from "svelte";

	export let today;

	let taskName = "";
	let description = "";
	let deadline = "";

	const dispatch = createEventDispatcher();

	function submitForm(e) {
		e.preventDefault();
		dispatch("addTask", { taskName, description, deadline });

		taskName = "";
		description = "";
		deadline = "";
	}

	function closeForm() {
		dispatch("closeForm");
	}
</script>

<div class="overlay">
	<div class="box">
		<form on:submit={submitForm}>
			<h2>Create Task</h2>
			<input type="text" placeholder="Task Name" bind:value={taskName} required />
			<textarea placeholder="Description" rows="4" bind:value={description}></textarea>

			<label for="deadline">Deadline</label>
			<input type="date" min={today} bind:value={deadline} required name="deadline" />

			<div class="actions">
				<button type="submit">Submit</button>
				<button type="button" on:click={closeForm}>Close</button>
			</div>
		</form>
	</div>
</div>

<style>
	.overlay {
		position: fixed;
		inset: 0;
		background: rgba(0, 0, 0, 0.5);
		display: flex;
		justify-content: center;
		align-items: center;
	}

	.box {
		background: white;
		padding: 20px;
		border-radius: 10px;
		width: 450px;
	}

	form {
		display: flex;
		flex-direction: column;
		gap: 15px;
	}
	.actions {
		display: flex;
		gap: 10px;
		justify-content: flex-end;
	}
</style>
