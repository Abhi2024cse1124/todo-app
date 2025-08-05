

import React, { useState } from 'react';

function ToDoItem({ task, deleteTask, toggleComplete, editTask }) {
const [isEditing, setIsEditing] = useState(false);
const [editedText, setEditedText] = useState(task.text);

const handleEdit = () => {
if (isEditing && editedText.trim()) {
    editTask(task.id, editedText);
}
setIsEditing(!isEditing);
};

return (
<li className={`todo-item ${task.completed ? 'completed' : ''}`}>
    {isEditing ? (
    <input
        value={editedText}
        onChange={(e) => setEditedText(e.target.value)}
    />
    ) : (
    <span onClick={() => toggleComplete(task.id)}>{task.text}</span>
    )}
    <div className="actions">
    <button onClick={handleEdit}>{isEditing ? 'Save' : 'Edit'}</button>
    <button onClick={() => deleteTask(task.id)}>Delete</button>
    </div>
</li>
);
}

export default ToDoItem;
