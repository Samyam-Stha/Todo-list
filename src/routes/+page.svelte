<!-- {<script>
	import { onMount } from "svelte";
	import TaskList from "./TaskList.svelte";
	import TaskForm from "./TaskForm.svelte";
	import TaskDetails from "./TaskDetails.svelte";

	let showForm = false;
	let todos = [];
	let selectedTodo = null;
	let editingTask = null; 

	let today = new Date().toISOString().split("T")[0];
	let db = null;

	
	onMount(() => {
		const request = indexedDB.open("TestDB", 1);

		request.onupgradeneeded = (e) => {
			const db = e.target.result;
			db.createObjectStore("tasks", { keyPath: "id", autoIncrement: true });
		};

		request.onsuccess = (e) => {
			db = e.target.result;
			loadData();
		};

		request.onerror = (e) => console.error("DB open error:", e.target.error);
	});

	
	function loadData() {
		if (!db) return;
		const tx = db.transaction("tasks", "readonly");
		const store = tx.objectStore("tasks");
		const req = store.getAll();

		req.onsuccess = () => {
			todos = req.result;
		};
	}

function modifyTask(event) {
	editingTask = event.detail;
	showForm = true;
}


	function handleAddTask(event) {
		const { id, taskName, description, deadline, status } = event.detail;
		const tx = db.transaction("tasks", "readwrite");
		const store = tx.objectStore("tasks");

		if (id) {
		
			const req = store.get(id);
			req.onsuccess = () => {
				const task = req.result;
				task.taskName = taskName;
				task.description = description;
				task.deadline = deadline;
				task.status = status;

				store.put(task);

				tx.oncomplete = () => {
					loadData();
					showForm = false;
					editingTask = null;
				};
			};
		} else {
			
			store.add({ taskName, description, deadline, status: status || "Pending" });
			tx.oncomplete = () => {
				loadData();
				showForm = false;
			};
		}

		tx.onerror = (e) => console.error("Add/Update error:", e.target.error);
	}


	function handleSelectTodo(event) {
		selectedTodo = event.detail;
	}

	
	function handleDeleteTask(event) {
		const id = event.detail;
		const tx = db.transaction("tasks", "readwrite");
		tx.objectStore("tasks").delete(id);

		tx.oncomplete = () => {
			if (selectedTodo?.id === id) selectedTodo = null;
			loadData();
		};
	}


	function handleStatusChange(event) {
		const { id, status } = event.detail;
		const tx = db.transaction("tasks", "readwrite");
		const store = tx.objectStore("tasks");
		const req = store.get(id);

		req.onsuccess = () => {
			const task = req.result;
			task.status = status;
			store.put(task);

			tx.oncomplete = () => {
				loadData();
				if (selectedTodo?.id === id) selectedTodo = task;
			};
		};
	}
</script>

<div class="container">
	<div class="left-box">
		<h2>Todo List</h2>
		<button class="open-btn" on:click={() => { showForm = true; editingTask = null; }}>
			+ Create a new task
		</button>

		<TaskList {todos} on:selectTodo={handleSelectTodo} />
	</div>

	<div class="right-box">
		<TaskDetails
			{selectedTodo}
			on:deleteTask={handleDeleteTask}
			on:statusChange={handleStatusChange}
			on:modifyTask={modifyTask}
		/>
	</div>
</div>

{#if showForm}
	<TaskForm
		{today}
		editTask={editingTask}
		on:addTask={handleAddTask}
		on:closeForm={() => {
			showForm = false;
			editingTask = null;
		}}
	/>
{/if}

<style>
	* {
		padding: 0;
		margin: 0;
		box-sizing: border-box;
	}

	.container {
		display: flex;
		padding: 20px;
		gap: 20px;
		width: 100%;
		height: 100%;
		justify-content: center;
	}

	.left-box {
		flex: 70%;
	}

	.right-box {
		flex: 30%;
	}

	.open-btn {
		text-align: left;
		padding: 10px;
		width: 100%;
		margin-bottom: 20px;
		border-radius: 8px;
		cursor: pointer;
		box-shadow: 0 0 2px 2px rgba(0, 0, 0, 0.1);
		background-color: white;
	}
</style>} -->
<script>
    import {tryTodo,selectedTodo,selectedTodoId} from './stores.js'
	import { onMount } from "svelte";
	import TaskList from "./TaskList.svelte";
	import TaskForm from "./TaskForm.svelte";
	import TaskDetails from "./TaskDetails.svelte";

	let showForm = false;
	let todos = [];
	let editingTask = null; 

	let today = new Date().toISOString().split("T")[0];
	let db = null;

	
	onMount(() => {
		const request = indexedDB.open("TestDB", 1);
		request.onupgradeneeded = (e) => {
			const db = e.target.result;
			db.createObjectStore("tasks", { keyPath: "id", autoIncrement: true });
		};
		request.onsuccess = (e) => {
			db = e.target.result;
			loadData();
		};
		request.onerror = (e) => console.error("DB open error:", e.target.error);
	});

	function loadData() {
		if (!db) return;
		const tx = db.transaction("tasks", "readonly");
		const store = tx.objectStore("tasks");
		const req = store.getAll();

		req.onsuccess = () => {
			todos = req.result;
            tryTodo.set(todos)
		};
	}
    console.log(todos)
    console.log($tryTodo)

	function deleteTask(id) {
    tryTodo.update(list => list.filter(t => t.id !== id));
    selectedTodoId.set(null);
  }

	

	function closeForm(){
		showForm = false;
		editingTask = null;
	}
	 function openNewTaskForm() {
    editingTask = null;
    showForm = true;
  }

  function openEditTaskForm(task) {
    editingTask = task;
    showForm = true;
  }
  function toggleStatus(task) {
    tryTodo.update(list =>
      list.map(t => t.id === task.id ? { ...t, status: t.status === "Complete" ? "Pending" : "Complete" } : t)
    );
  }
	
</script>

<div class="container">
	<div class="left-box">
		<h2>Todo List</h2>
		<button class="open-btn" on:click={openNewTaskForm}>
			+ Create a new task
		</button>

		<TaskList />
	</div>

	<div class="right-box">
		<TaskDetails
			  onEdit={openEditTaskForm} 
      		onDelete={deleteTask} 
      	onToggleStatus={toggleStatus}
		{db}
		{loadData}
		/>
	</div>
</div>

{#if showForm}
	<TaskForm
		{db}
		{today}
		editTask={editingTask}
		onClose={closeForm}
		{loadData}
		
	/>
{/if}

<style>
	* {
		padding: 0;
		margin: 0;
		box-sizing: border-box;
	}

	.container {
		display: flex;
		padding: 20px;
		gap: 20px;
		width: 100%;
		height: 100%;
		justify-content: center;
	}

	.left-box {
		flex: 70%;
	}

	.right-box {
		flex: 30%;
	}

	.open-btn {
		text-align: left;
		padding: 10px;
		width: 100%;
		margin-bottom: 20px;
		border-radius: 8px;
		cursor: pointer;
		box-shadow: 0 0 2px 2px rgba(0, 0, 0, 0.1);
		background-color: white;
	}
</style>