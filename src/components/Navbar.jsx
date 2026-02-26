import { NavLink, Outlet } from "react-router-dom";
import './NavbarStyle.css'
export default function Navbar(){
    return (
        <>
        <div className="navbar-header">
            <div className="left-menu">
                <h2>Navbar</h2>

            </div>
            <div className="right-menu">
                <ul>
                    <li>
                        <NavLink to="/">Home</NavLink>
                    </li>
                    <li>
                        <NavLink to="/about">About</NavLink>
                    </li>
                    <li>
                        <NavLink to="/contact">Contact</NavLink>
                    </li>
                    <li>
                        <NavLink to="/college">College</NavLink>
                    </li>

                    <li>
                        <NavLink to="/user/list">User</NavLink>
                    </li>
                </ul>
            </div>

        </div>
        <Outlet/>
        </>
    )
}