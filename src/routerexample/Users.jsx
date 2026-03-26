import React from 'react'
import { useLoaderData } from 'react-router-dom'
import { Link } from "react-router-dom";

export default function Users() {
    const users = useLoaderData()
  return (
    <div>
        <h1>Users List</h1>
        {
            
            users.map(user=>(
                
                <p key={user.id}><Link to={`/user/${user.id}`}>{user.name}</Link></p>
            ))
        }
    </div>
  )
}
