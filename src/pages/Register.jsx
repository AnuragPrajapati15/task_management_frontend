import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';

function Register() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        setLoading(true);
        try {
            await api.post('/register', { name, email, password });
            setSuccess('Registration successful! Redirecting to login...');
            setTimeout(() => {
                navigate('/login');
            }, 2000);
        } catch (err) {
            setError(err.response?.data?.detail || 'Registration failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="d-flex align-items-center justify-content-center" style={{ minHeight: '80vh' }}>
            <div className="w-100" style={{ maxWidth: '450px' }}>
                <div className="card shadow border-0 rounded-lg">
                    <div className="card-header bg-white text-center py-4 border-bottom-0">
                        <h3 className="mb-0 font-weight-bold text-primary">Create an Account</h3>
                        <p className="text-muted small mb-0">Join us to manage your tasks efficiently</p>
                    </div>
                    <div className="card-body p-4">
                        {error && <div className="alert alert-danger small">{error}</div>}
                        {success && <div className="alert alert-success small">{success}</div>}
                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label className="small font-weight-bold">Full Name</label>
                                <input
                                    type="text"
                                    className="form-control form-control-lg"
                                    placeholder="John Doe"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label className="small font-weight-bold">Email address</label>
                                <input
                                    type="email"
                                    className="form-control form-control-lg"
                                    placeholder="name@example.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label className="small font-weight-bold">Password</label>
                                <input
                                    type="password"
                                    className="form-control form-control-lg"
                                    placeholder="Create a password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                            </div>
                            <button disabled={loading} type="submit" className="btn btn-primary btn-lg btn-block mt-4 shadow-sm">
                                {loading ? 'Registering...' : 'Sign Up'}
                            </button>
                        </form>
                    </div>
                    <div className="card-footer bg-light text-center py-3">
                        <small className="text-muted">
                            Already have an account? <Link to="/login" className="font-weight-bold text-primary">Log in</Link>
                        </small>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Register;
