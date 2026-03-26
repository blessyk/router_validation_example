export const usersLoarders = async ()=>{
    const response = await fetch("https://jsonplaceholder.typicode.com/users")
    return response.json()
}
//export default usersLoarders;