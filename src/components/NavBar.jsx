import {NavLink} from 'react-router-dom'

function NavBar(){
    return (
        <nav className="navbar">
            <NavLink to="/" className="nav-link">Home</NavLink>
            <NavLink to="/about" className="nav-link">About</NavLink>
            <NavLink to="/fitur" className="nav-link">Fitur Keren</NavLink>
        </nav>
    )
}

export default NavBar;