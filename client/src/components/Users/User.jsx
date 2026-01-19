import { useState } from "react";
import { useEffect } from "react";

const User = () => {
  const [user, setUser] = useState([]);

  const getUser = () => {
    fetch("http://localhost:3000/api/user")
      .then((res) => res.json())
      .then((json) => setUser(json));
  };

  useEffect(() => {
    getUser();
  }, []);

  return (
    <div className="grid grid-cols-3 gap-5 my-10">
      {user.map((data) => {
        return (
          <>
            <div>
              <div className="my-2 border rounded-md shadow-md hover:shadow-2xl border-green-300 shadow-xl p-3">
                <h1>Name : {data.name} </h1>
                <h1>UserName : {data.username}</h1>
                <h1>email : {data.email}</h1>
              </div>
            </div>
          </>
        );
      })}
    </div>
  );
};

export default User;
