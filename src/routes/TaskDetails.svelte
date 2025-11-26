<script>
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
