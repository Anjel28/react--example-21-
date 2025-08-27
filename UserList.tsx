import React, { useState, useEffect } from 'react';
import axiosInstance from '../api/axiosInstance';


export interface User{
    id: number;
    name: string;
    email: string;
}

const UserList: React.FC = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
         fetch('https://jsonplaceholder.typicode.com/users')
         .then((res) => {
            if (!res.ok) throw new Error('Network responser was not ok');
            return res.json();
         })
         .then((data: User[]) => {
            setUsers(data);
            setLoading(false);
         })
         .catch((err)=> {
            setError(err.message);
            setLoading(false);

         })
    }, []);

    if(loading) return <p>Loading...</p>
    if(error) return <p>Error: {error}</p>

    return(
        <ul>
            {users.map((user) =>  (
                <li key={user.id}>
                    <strong>{user.name}</strong> - {user.email}
                </li>
            ))}
        </ul>
    )

}

export default UserList;