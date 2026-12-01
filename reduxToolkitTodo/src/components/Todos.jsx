
import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {addTodo,removeTodo,updateTodo} from '../features/todo/todoSlice';

function Todos() {
    const todos = useSelector((state) => state.todos);
    const dispatch = useDispatch();

    const [input, setInput] = useState('');
    const [editId, setEditId] = useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!input.trim()) return;

        if (editId !== null) {
            dispatch(updateTodo({
                id: editId,
                text: input
            }));

            setEditId(null);
        } else {
            dispatch(addTodo(input));
        }

        setInput('');
    };

    const handleEdit = (todo) => {
        setInput(todo.text);
        setEditId(todo.id);
    };

    
return (
    <div className="max-w-lg mx-auto mt-10 px-4">
        <h2 className="text-2xl font-bold text-center mb-6">
            My Todos
        </h2>

        <form onSubmit={handleSubmit} className="flex gap-3 mb-8">
            <input
                type="text"
                placeholder="Enter a Todo..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 min-w-0 bg-gray-800 rounded border border-gray-700 px-3 py-2 text-white outline-none focus:border-indigo-500"
            />

            <button
                type="submit"
                className="bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded"
            >
                {editId !== null ? 'Save Update' : 'Add Todo'}
            </button>
        </form>

        <ul className="space-y-3">
            {todos.map((todo) => (
                <li
                    key={todo.id}
                    className="flex items-center justify-between gap-3 bg-gray-800 rounded-lg p-3"
                >
                    <span className="flex-1 break-words">
                        {todo.text}
                    </span>

                    <div className="flex gap-2 shrink-0">
                        <button
                            onClick={() => handleEdit(todo)}
                            className="bg-yellow-500 hover:bg-yellow-600 text-black px-3 py-1 rounded"
                        >
                            Update
                        </button>

                        <button
                            onClick={() => {
                                dispatch(removeTodo(todo.id));

                                if (editId === todo.id) {
                                    setEditId(null);
                                    setInput('');
                                }
                            }}
                            className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                        >
                            Delete
                        </button>
                    </div>
                </li>
            ))}
        </ul>
    </div>
);

}

export default Todos;
