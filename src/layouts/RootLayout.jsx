import {Link, Outlet} from 'react-router-dom'

export default function RootLayout(){
    return(
        <div>
            <nav style ={{background :"#eee", padding:"10px"}}>
                <Link to = "/" >Home|</Link>
                <Link to = "/about" >About|</Link>
                <Link to = "/users" >Users</Link>
            </nav>
            <hr/>
            <Outlet />
        </div>
    )
}