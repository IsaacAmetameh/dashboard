import React from 'react';
import telecelLogo from "../assets/Telecel-logo.png"
import 'bootstrap/dist/css/bootstrap.min.css';

const Navbar = () => {
    return(
        <nav className="navbar navbar-light bg-light px-4 shadow-sm">
            <div className="d-flex align-items-center">
                <img
                    src={telecelLogo}
                    alt="Telecel Logo"
                    height="60"
                    className="mr-2"
                />
            </div>
        </nav>
    );
};

export default Navbar;




















/* < form className='form-inline'>
                <select className='form-control'>
                    <option>Select User to Impersonate</option>
                    <option>Admin</option>
                    <option>Manager</option>
                </select>
            // </form> */