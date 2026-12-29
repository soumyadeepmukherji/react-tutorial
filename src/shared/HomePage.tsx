import { NavLink } from "react-router-dom";

export default function HomePage(){
    return (
        <>
        <div className="topic-grid">
            <NavLink to='state' className='topic'>State</NavLink>
        </div>
        </>
    )
}