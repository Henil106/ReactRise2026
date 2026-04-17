// import { useEffect, useState } from "react";

// const UserData = () => {
//     const[users, setUsers] = useState([]);
//     const[loading, setLoading] = useState([true]);  
    
// ``
//     useEffect(() => {
//         console.log("Component Mounted"); 
//     })

//     useEffect( () => {
//     //     fetch("https://jsonplaceholder.typicode.com/users")
//     //     .then(res => res.json())
//     //     .then(data => {
//     //         setUsers(data)
//     //         setLoading(false); 
//     //     })
//     //     .catch((err) => {
//     //         console.error("Error fetching data:", err); 
//     //         setLoading(false); 
//     //     }); 

//     // using async await
//     const fetchData = async () => {
//         try{
//             const res = await fetch("https://jsonplaceholder.typicode.com/users"); 
//             const data = await res.json(); 

//             setUsers(data); 
//             setLoading(false); 
//         } catch (err) {
//             console.log("error fetching data", err); 
//             setLoading(false); 

//         }
//     }; 

//     fetchData(); 

//     }, []); 

//     return (
//         <>
//         {loading ? (
//             <h3>Loading....</h3> 
//         ) : (
//             users.map(user => (
//                 <p key={user.id}>User id : {user.id},  Name : {user.name}, Email : {user.email}, City : {user.address.city}, company : {user.company.name}</p>
//                 // <p key = {user.address}>{user.address.city} </p>
//             ))
//         )}
//         </>
//     );
// }




import { useGetUsersQuery } from "./users/userApi";

const UserData = () => {
    const { data: user, isLoading, isError }= useGetUsersQuery(); 


    if(isLoading) {
        return <h3>Loading....</h3>
    }


    if(isError) {
        return (
            <p>Something went wrong.</p>
        )
    }


    return (
        <>
        {user?.map((u) => (
            <p key={u.id}>{u.name}</p>
        ))}
        </>
    );
};

export default UserData; 