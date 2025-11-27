import { writable } from 'svelte/store';
import { derived } from 'svelte/store';

export const tryTodo = writable([]);

export const selectedTodoId = writable(null);

export const selectedTodo = derived(
	[tryTodo, selectedTodoId],
	([$tryTodo, $selectedTodoId]) => $tryTodo.find((task) => task.id === $selectedTodoId) || null
);
