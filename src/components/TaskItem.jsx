import React, { useState } from 'react';

function TaskItem({ task, onUpdateStatus, onDelete }) {
    const isCompleted = task.status === 'Completed';
    const [loading, setLoading] = useState(false);

    const handleStatusChange = async () => {
        setLoading(true);
        await onUpdateStatus(task.id, isCompleted ? 'Pending' : 'Completed');
        setLoading(false);
    };

    const handleDelete = async () => {
        setLoading(true);
        await onDelete(task.id);
    };

    return (
        <div className={`card mb-3 shadow-sm border-0 ${isCompleted ? 'bg-light border-light' : ''}`}>
            <div className="card-body d-flex flex-column flex-md-row justify-content-between align-items-md-center p-4">
                <div className="mb-3 mb-md-0">
                    <h5 className={`card-title font-weight-bold mb-1 ${isCompleted ? 'text-muted' : 'text-dark'}`}>
                        {isCompleted && <del>{task.title}</del>}
                        {!isCompleted && task.title}
                    </h5>
                    {task.description && (
                        <p className={`card-text mb-2 ${isCompleted ? 'text-muted' : ''}`}>{task.description}</p>
                    )}
                    <span className="badge badge-pill badge-secondary mr-2 px-3 py-2">
                        <i className="fa fa-calendar mr-1"></i>
                        {task.due_date ? task.due_date : 'No specific date'}
                    </span>
                    <span className={`badge badge-pill px-3 py-2 ${isCompleted ? 'badge-success' : 'badge-warning'}`}>
                        {task.status}
                    </span>
                </div>
                <div className="d-flex align-items-center">
                    <button
                        disabled={loading}
                        className={`btn btn-sm px-3 mr-2 shadow-sm ${isCompleted ? 'btn-outline-secondary' : 'btn-success'}`}
                        onClick={handleStatusChange}
                    >
                        {isCompleted ? 'Mark as Pending' : 'Mark as Completed'}
                    </button>
                    <button
                        disabled={loading}
                        className="btn btn-sm btn-outline-danger px-3 shadow-sm"
                        onClick={handleDelete}
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
}

export default TaskItem;
