import React, { useEffect, useState } from 'react'
import axios from 'axios'
import UserViewData from '../../shuvo/UserViewData';


export default function User() {
  const [userData,setUserData]=useState([]);
  const[selectedData,setSelectedData]=useState(null);
  useEffect(()=>{
    axios.get("https://api.freeapi.app/api/v1/public/randomusers").then((res)=>{
      setUserData(res.data.data.data);
      console.log(res.data.data.data);
    })
   },[])

  
   
  console.log(userData);
  return (
    <div>
      <h3>Users</h3>
      <h3>User</h3>
        <table>
          <tr>
            <th>Name</th>
            <th>Location</th>
            <th>Country</th>
            <th>Action</th>
          </tr>
          {userData.map((x)=>(
             <tr>
             <td>{x.name.first}</td>
             <td>{x.location.street.name}</td>
             <td>{x.location.country}</td>
             <td>
              <button onClick={() => setSelectedData(x)}>View</button>
             </td>
           </tr>
         
          ))}
           
        </table>
        {selectedData && (
          <div>
            <h3>Show Data</h3>
            <p><strong>name:</strong>{selectedData.name.first}</p>
            <p><strong>location:</strong>{selectedData.location.street.name}</p>
            <p><strong>country:</strong>{selectedData.location.country}</p>
          </div>
        )}
        <UserViewData y={selectedData}/>
    </div>
  )
}
