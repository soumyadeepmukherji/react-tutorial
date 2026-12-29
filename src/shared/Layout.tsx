import { NavLink, Outlet } from "react-router-dom";

export default function Layout(){
    return(
        <>
        <nav className="navMenu">
            <h2 className="logo">React Tutorial</h2>
            <NavLink to='/' className='navlink' >Home</NavLink>
            <NavLink to='state' className='navlink' >State</NavLink>
        </nav>

        <main className="container">
            <Outlet />
        </main>
        </>
    )
}