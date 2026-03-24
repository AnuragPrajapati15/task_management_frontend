import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import TaskItem from '../components/TaskItem';
import TaskForm from '../components/TaskForm';

function Dashboard() {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }
        fetchTasks();
    }, [user, navigate]);

    const fetchTasks = async () => {
        try {
            const response = await api.get('/tasks');
            setTasks(response.data);
        } catch (error) {
            console.error('Error fetching tasks:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleAddTask = async (newTask) => {
        try {
            const response = await api.post('/tasks', newTask);
            setTasks([response.data, ...tasks]);
        } catch (error) {
            console.error('Error adding task:', error);
        }
    };

    const handleUpdateStatus = async (id, status) => {
        try {
            const response = await api.put(`/tasks/${id}`, { status });
            // Safely merge the local task with the new status (or updated object if API returns it)
            setTasks(tasks.map(t => t.id === id ? { ...t, ...response.data, status } : t));
        } catch (error) {
            console.error('Error updating task:', error.response?.data || error.message);
        }
    };

    const handleDelete = async (id) => {
        try {
            await api.delete(`/tasks/${id}`);
            setTasks(tasks.filter(t => t.id !== id));
        } catch (error) {
            console.error('Error deleting task:', error);
        }
    };

    if (loading) return (
        <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '60vh' }}>
            <div className="spinner-border text-primary" role="status">
                <span className="sr-only">Loading...</span>
            </div>
        </div>
    );

    const pendingTasks = tasks.filter(t => t.status !== 'Completed');
    const completedTasks = tasks.filter(t => t.status === 'Completed');

    return (
        <div className="py-4">

            <div className="container">
                <TaskForm onTaskAdded={handleAddTask} />

                <div className="row mt-5">
                    <div className="col-12">
                        <h4 className="font-weight-bold mb-4">
                            Active Tasks <span className="badge badge-primary badge-pill ml-2">{pendingTasks.length}</span>
                        </h4>

                        {tasks.length === 0 ? (
                            <div className="alert alert-light text-center py-5 border">
                                <i className="fa fa-inbox fa-3x text-muted mb-3 d-block"></i>
                                <h5 className="text-secondary">Your inbox is empty</h5>
                                <p className="text-muted mb-0">Create a new task above to get started.</p>
                            </div>
                        ) : (
                            <>
                                {pendingTasks.map(task => (
                                    <TaskItem
                                        key={task.id}
                                        task={task}
                                        onUpdateStatus={handleUpdateStatus}
                                        onDelete={handleDelete}
                                    />
                                ))}

                                {completedTasks.length > 0 && (
                                    <div className="mt-5">
                                        <h5 className="font-weight-bold text-muted mb-4 border-bottom pb-2">Completed Tasks</h5>
                                        {completedTasks.map(task => (
                                            <TaskItem
                                                key={task.id}
                                                task={task}
                                                onUpdateStatus={handleUpdateStatus}
                                                onDelete={handleDelete}
                                            />
                                        ))}
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Dashboard;
