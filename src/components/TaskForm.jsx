import React, { useState } from 'react';

function TaskForm({ onTaskAdded }) {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [dueDate, setDueDate] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        await onTaskAdded({ title, description, due_date: dueDate });
        setTitle('');
        setDescription('');
        setDueDate('');
        setLoading(false);
    };

    return (
        <div className="card shadow-sm border-0 rounded-lg mb-5">
            <div className="card-header bg-white border-bottom-0 pt-4 pb-0">
                <h5 className="mb-0 font-weight-bold text-primary">
                    <i className="fa fa-plus-circle mr-2"></i>Create New Task
                </h5>
            </div>
            <div className="card-body p-4">
                <form onSubmit={handleSubmit}>
                    <div className="row">
                        <div className="col-md-4">
                            <div className="form-group">
                                <label className="small font-weight-bold text-muted">Task Title</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="e.g. Finish quarterly report"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    required
                                />
                            </div>
                        </div>
                        <div className="col-md-5">
                            <div className="form-group">
                                <label className="small font-weight-bold text-muted">Description (Optional)</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Task details"
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="col-md-3">
                            <div className="form-group">
                                <label className="small font-weight-bold text-muted">Due Date</label>
                                <input
                                    type="date"
                                    className="form-control"
                                    value={dueDate}
                                    onChange={(e) => setDueDate(e.target.value)}
                                />
                            </div>
                        </div>
                    </div>
                    <div className="d-flex justify-content-end mt-2">
                        <button disabled={loading} type="submit" className="btn btn-primary px-4 shadow-sm">
                            {loading ? 'Adding...' : 'Add Task'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default TaskForm;
