import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import api from '../api/axios';

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useContext(AuthContext);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const response = await api.post('/login', { email, password });
            login(response.data.access_token);
        } catch (err) {
            setError(err.response?.data?.detail || 'Login failed. Please check your credentials.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="d-flex align-items-center justify-content-center" style={{ minHeight: '80vh' }}>
            <div className="w-100" style={{ maxWidth: '400px' }}>
                <div className="card shadow border-0 rounded-lg">
                    <div className="card-header bg-white text-center py-4 border-bottom-0">
                        <h3 className="mb-0 font-weight-bold text-primary">Welcome Back</h3>
                        <p className="text-muted small mb-0">Please sign in to your account</p>
                    </div>
                    <div className="card-body p-4">
                        {error && <div className="alert alert-danger small">{error}</div>}
                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label className="small font-weight-bold">Email address</label>
                                <input
                                    type="email"
                                    className="form-control form-control-lg"
                                    placeholder="Enter email"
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
                                    placeholder="Password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                            </div>
                            <button disabled={loading} type="submit" className="btn btn-primary btn-lg btn-block mt-4 shadow-sm">
                                {loading ? 'Signing in...' : 'Sign In'}
                            </button>
                        </form>
                    </div>
                    <div className="card-footer bg-light text-center py-3">
                        <small className="text-muted">
                            Don't have an account? <Link to="/register" className="font-weight-bold text-primary">Register Now</Link>
                        </small>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Login;
