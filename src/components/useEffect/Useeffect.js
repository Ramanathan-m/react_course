import React, { useEffect, useState } from "react";

const Useeffect = () => {

    const [users, setUsers] = useState([]);

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
            .then((response) => response.json())
            .then((data) => setUsers(data));
    }, []);

console.log(users)



return (
    <>
        {/* <ul>
            {users.map((user) => (
                <li key={user.id}>{user.name}</li>
            ))}
        </ul> */}


        <ul>
            {users.map((user) => (
                <li key={user.id}>{user.email}</li>
            ))}
        </ul>
    </>
    );
};

export default Useeffect;
