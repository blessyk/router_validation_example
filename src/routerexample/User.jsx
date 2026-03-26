import { useParams } from "react-router-dom";
import { useLoaderData } from 'react-router-dom'

function User() {
    const users = useLoaderData()
  const { id } = useParams();

  const user = users.find((u) => u.id === parseInt(id));

  if (!user) {
    return <h3>User not found</h3>;
  }

  return (
    <div>
      <h2>User Details</h2>
      <p>ID: {user.id}</p>
      <p>Name: {user.name}</p>
    </div>
  );
}

export default User;