<!-- {<script>
	import { createEventDispatcher, onMount } from "svelte";

	export let today;
	export let editTask = null; 

	const dispatch = createEventDispatcher();


	let taskName = "";
	let description = "";
	let deadline = "";
	let isComplete = false; 


	$: if (editTask) {
		taskName = editTask.taskName;
		description = editTask.description;
		deadline = editTask.deadline;
		isComplete = editTask.status === "Complete";
	}

	function submitForm(e) {
		e.preventDefault();

		const status = isComplete ? "Complete" : "Pending";

		const taskData = editTask
			? { id: editTask.id, taskName, description, deadline, status }
			: { taskName, description, deadline, status };

		dispatch("addTask", taskData);

		if (!editTask) {
			taskName = "";
			description = "";
			deadline = "";
			isComplete = false;
		}
	}

	function closeForm() {
		dispatch("closeForm");
	}
</script>

<div class="overlay">
	<div class="box">
		<form on:submit={submitForm}>
			<h2>{editTask ? "Modify Task" : "Create Task"}</h2>

			<input type="text" placeholder="Task Name" bind:value={taskName} required />
			<textarea placeholder="Description" rows="4" bind:value={description}></textarea>

			<label for="deadline">Deadline</label>
			<input type="date" min={today} bind:value={deadline} required name="deadline" />

			<label class="checkbox-label">
				<input type="checkbox" bind:checked={isComplete} />
				Mark Complete
			</label>

			<div class="actions">
				<button type="submit">{editTask ? "Update" : "Submit"}</button>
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
		z-index: 10;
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

	input[type="text"],
	textarea,
	input[type="date"] {
		padding: 8px;
		border: 1px solid #ccc;
		border-radius: 6px;
		width: 100%;
		box-sizing: border-box;
	}

	.checkbox-label {
		display: flex;
		align-items: center;
		gap: 8px;
		font-weight: 500;
	}

	.actions {
		display: flex;
		gap: 10px;
		justify-content: flex-end;
	}

	button {
		padding: 6px 12px;
		border: none;
		border-radius: 6px;
		cursor: pointer;
	}

	button[type="submit"] {
		background-color: #008cff;
		color: white;
	}

	button[type="button"] {
		background-color: #ccc;
		color: black;
	}
</style>
} -->

<script>
	import {tryTodo, selectedTodo} from './stores.js'

	export let onClose;
	export let today;
	export let editTask = null; 
	export let db;
	export let loadData

	let taskName = "";
	let description = "";
	let deadline = "";
	let isComplete = false; 


	$: if (editTask) {
		taskName = editTask.taskName;
		description = editTask.description;
		deadline = editTask.deadline;
		isComplete = editTask.status === "Complete";
	}

	function submitForm(e) {
		e.preventDefault();

		const tx= db.transaction("tasks","readwrite");
		const store= tx.objectStore("tasks");
	
		const newTask={
			taskName ,
			description ,
			deadline ,
			status: isComplete ? "Complete" : "Pending",
		}
		
		if (editTask) {
			newTask.id=editTask.id;
		
		store.put(newTask)
        tryTodo.update(list =>
           list.map(t => t.id === editTask.id ? newTask : t)
        );
        alert("Task has been updated");
    } 

	else {
		store.add(newTask)
        tryTodo.update(list => [...list, newTask]);
        alert("New task has been added");

	}


 tx.oncomplete = () => {
        loadData(); 
        onClose();   
    };

    tx.onerror = (e) => console.error("Transaction error:", e.target.error);
	}

	
</script>

<div class="overlay">
	<div class="box">
		<form on:submit={submitForm}>
			<h2>{editTask ? "Modify Task" : "Create Task"}</h2>

			<input type="text" placeholder="Task Name" bind:value={taskName} required />
			<textarea placeholder="Description" rows="4" bind:value={description}></textarea>

			<label for="deadline">Deadline</label>
			<input type="date" min={today} bind:value={deadline} required name="deadline" />

			

			<div class="actions">
				<button type="submit">{editTask ? "Update" : "Submit"}</button>
				<button type="button" on:click={onClose}>Close</button>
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
		z-index: 10;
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

	input[type="text"],
	textarea,
	input[type="date"] {
		padding: 8px;
		border: 1px solid #ccc;
		border-radius: 6px;
		width: 100%;
		box-sizing: border-box;
	}
/* 
	.checkbox-label {
		display: flex;
		align-items: center;
		gap: 8px;
		font-weight: 500;
	} */

	.actions {
		display: flex;
		gap: 10px;
		justify-content: flex-end;
	}

	button {
		padding: 6px 12px;
		border: none;
		border-radius: 6px;
		cursor: pointer;
	}

	button[type="submit"] {
		background-color: #008cff;
		color: white;
	}

	button[type="button"] {
		background-color: #ccc;
		color: black;
	}
</style>
