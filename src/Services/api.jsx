import axios from "axios"

export const checkEmail = async (email) =>{
    const res = await axios.get(`https://jsonplaceholder.typicode.com/users`)
    const users = res.data
    const exists = users.some(
        user=> user.email.toLowerCase() === email.toLowerCase()
    )
    return exists
}