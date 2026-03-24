import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

function Navbar() {
    const { user, logout } = useContext(AuthContext);
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm">
            <Link className="navbar-brand font-weight-bold" to="/">
                <i className="fa fa-check-square-o mr-2"></i>Task Manager
            </Link>
            <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                <span className="navbar-toggler-icon"></span>
            </button>

            <div className="collapse navbar-collapse" id="navbarSupportedContent">
                <ul className="navbar-nav mr-auto">
                    {user && (
                        <li className="nav-item active">
                            <Link className="nav-link" to="/dashboard">Dashboard</Link>
                        </li>
                    )}
                </ul>
                <div className="form-inline my-2 my-lg-0">
                    {user ? (
                        <button className="btn btn-outline-danger my-2 my-sm-0" onClick={logout}>
                            Logout
                        </button>
                    ) : (
                        <Link to="/login" className="btn btn-outline-primary my-2 my-sm-0">
                            Login
                        </Link>
                    )}
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
