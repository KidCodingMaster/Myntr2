import { NavLink } from 'react-router-dom';

export function Navbar() {
    return (
        <nav className="navbar">
            <NavLink to={'/'}><img src="src/assets/logo.png" className='logo' /></NavLink>
            <ul className="nav-links">
                <li><NavLink to="/" end className={'nav-link'}>Home</NavLink></li>
                <li><NavLink to="/about" className={'nav-link'}>About</NavLink></li>
                <li><NavLink to="/services" className={'nav-link'}>Services</NavLink></li>
            </ul>

            <div className="right-navbar">
                <NavLink to="/login" className={'nav-link'}><button>Login</button></NavLink>
                <NavLink to="/signup" className={'nav-link'}><button>Sign up</button></NavLink>
            </div>
        </nav>
    )
}