import { useState, useEffect } from "react";

interface Todo {
    id: string;
    text: string;
    isComplete: boolean;
}

export function useTodos(){
    const [todos, setTodos] = useState<Todo[]>(() => {
        try {
            const saved = localStorage.getItem("jdt_todos");
            return saved ? JSON.parse(saved) : [];
        } catch {
            return [];
        }
    });

    useEffect(() => {
        localStorage.setItem("jdt_todos", JSON.stringify(todos));
    }, [todos]);

    function addTodo(text : string){
        setTodos([
            { id: crypto.randomUUID(), text: text, isComplete: false },
            ...todos
        ])
    }

    function removeTodo(id : string){
        setTodos(todos.filter(a => a.id !== id))
    }

    function completeTodo(id: string){
        setTodos(todos.map((todo) => {
            if (todo.id === id) {
              return {...todo, isComplete: true} ;
            } else {
              return todo;
            }
          }))
    }

    function clearTodos(){
        setTodos([]);
    }

    return {todos, addTodo, removeTodo, completeTodo, clearTodos}
}