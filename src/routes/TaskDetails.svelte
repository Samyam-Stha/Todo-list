<!-- {<script>
export let selectedTodo = null;
import { createEventDispatcher } from "svelte";

const dispatch = createEventDispatcher();

function deleteTask(id) {
    const ok = confirm("Are you sure you want to delete this task?");
    if (!ok) return;

    dispatch("deleteTask", id);
}

function modifyTask() {
    dispatch("modifyTask", selectedTodo);
}

function statusChange(e) {
    const newStatus = e.target.checked ? "Complete" : "Pending";

    dispatch("statusChange", {
        id: selectedTodo.id,
        status: newStatus
    });
}
</script>

<section class="details">
{#if selectedTodo}
    <h2>Task: {selectedTodo.taskName}</h2>
    <input 
            type="checkbox" 
            checked={selectedTodo.status === "Complete"}
            on:change={statusChange}
        />
        Mark Complete
    
    <p>Description: {selectedTodo.description}</p>
    <p><strong>Deadline:</strong> {selectedTodo.deadline}</p>

    <div class="btns">
        <button class="modify-btn" on:click={modifyTask}>
            Modify
        </button>

        <button
            class="delete-btn"
            on:click={() => deleteTask(selectedTodo.id)}
        >
            Delete
        </button>
    </div>

{:else}
    <p>Select a task to see details.</p>
{/if}
</section>

<style>
.details {
    padding: 15px;
    border: 1px solid #ccc;
    border-radius: 10px;
    background: #f6f6f6;
    height: 85vh;
}

.btns {
    display: flex;
    gap: 10px;
    margin-top: 10px;
}

.modify-btn {
    padding: 6px 12px;
    background-color: #008cff;
    color: white;
    border: none;
    border-radius: 8px;
    cursor: pointer;
}

.delete-btn {
    padding: 6px 12px;
    background-color: red;
    color: white;
    border: none;
    border-radius: 8px;
    cursor: pointer;
}
</style>
} -->

<script>
import {tryTodo, selectedTodo,selectedTodoId} from './stores.js'

export let db;
export let loadData;


$: task=$selectedTodo;





function deleteTask(id) {

    const tx= db.transaction("tasks","readwrite");
	const store= tx.objectStore("tasks");
    const ok = confirm("Are you sure you want to delete this task?");
    if (!ok) return;

    store.delete(id)

    tryTodo.update(current => current.filter(t => t.id !== id));
    selectedTodoId.set(null);

}

function statusChange(e){
    let updatedTask;
 
    const newStatus= e.target.checked? "Complete": "Pending";

  
    tryTodo.update(list =>
    list.map(x => {
        if (x.id === $selectedTodo.id) {
            updatedTask={ ...x, status: newStatus };
            return updatedTask;
        } else {
            return x;
        }
    })
    

);

   const tx = db.transaction("tasks", "readwrite");
    const store = tx.objectStore("tasks");
    store.put(updatedTask);

    loadData();
    
}

export let onEdit;

function modifyTask(){
    onEdit(task);
}



</script>

<section class="details">
{#if task}
    <h2>Task: {task.taskName}</h2>
    <input 
            type="checkbox" 
            checked={task.status === "Complete"}
            on:change={statusChange}
        />
        Mark Complete
    
    <p>Description: {task.description}</p>
    <p><strong>Deadline:</strong> {task.deadline}</p>

    <div class="btns">
        <button class="modify-btn" on:click={modifyTask}>
            Modify
        </button>

        <button
            class="delete-btn"
            on:click={() => deleteTask(task.id)}
        >
            Delete
        </button>
    </div>

{:else}
    <p>Select a task to see details.</p>
{/if}
</section>

<style>
.details {
    padding: 15px;
    border: 1px solid #ccc;
    border-radius: 10px;
    background: #f6f6f6;
    width: 300px; 
    height: 85vh;
    position: fixed;
    top: 20px;
    right: 20px; 
    overflow-y: auto;
}

.btns {
    display: flex;
    gap: 10px;
    margin-top: 10px;
}

.modify-btn {
    padding: 6px 12px;
    background-color: #008cff;
    color: white;
    border: none;
    border-radius: 8px;
    cursor: pointer;
}

.delete-btn {
    padding: 6px 12px;
    background-color: red;
    color: white;
    border: none;
    border-radius: 8px;
    cursor: pointer;
}
</style>
