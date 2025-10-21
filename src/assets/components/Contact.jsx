import React,{ useState } from 'react'

export default function Contact() {
  const [inputDataName,setInputDataName]=useState();
  const[inputDataEmail,setInputDataEmail]=useState();
  const[inputDataPhone,setInputDataPhone]=useState();
  const[dataList,setDataList]=useState([]);

 const handleSubmit=(e)=>{
   console.log(inputDataName,inputDataEmail,inputDataPhone);
   setDataList([...dataList,{
     name:inputDataName,
     email:inputDataEmail,
     phone:inputDataPhone
   }])
   setInputDataName("")
   setInputDataEmail("")
   setInputDataPhone("")
 }


 console.log(dataList);
 
   
   return (
     <div>
           <div>
             <label>Name:</label>
             <input onChange={(e)=>setInputDataName(e.target.value)} value={inputDataName} type="text"/>
           </div><br></br>
           <div>
             <label>Email:</label>
             <input onChange={(e)=>setInputDataEmail(e.target.value)} value={inputDataEmail} type="email"/>
           </div><br></br>
           <div>
             <label>Phone no:</label>
             <input onChange={(e)=>setInputDataPhone(e.target.value)} value={inputDataPhone} type="text"/>
           </div>
           <button onClick={(e)=>handleSubmit()}>submit</button>
           <table border="1px" style={{margin:"30px",width:"80%"}}>
             <thead>
               <tr>
                 <th>Name</th>
                 <th>Email</th>
                 <th>Phone</th>
                 
                 
               </tr>
               </thead>
               <tbody>
                {dataList?.map((x)=>(
                 <tr>
                 <td>{x.name}</td>
                 <td>{x.email}</td>
                 <td>{x.phone}</td>
          
                 
                 </tr>
 
                ))
 
                }
                 
                 
 </tbody>
               
                  
 
           </table>
 
     </div>     
      
    
   )
 }
 
