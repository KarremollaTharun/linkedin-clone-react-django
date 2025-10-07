import { useState, useEffect } from "react";
import axios from 'axios';
import Cookies from 'js-cookie';
import { useNavigate } from "react-router-dom";
import styles from "./New_job.module.css"

export default function New_Job(){
     const API_URL = process.env.REACT_APP_API_URL
    const [Title,setTitle] = useState('')
    const [Company,setCompany] = useState('')
    const [Description,setDescription] = useState('')
    const [Salary,setSalary] = useState('')
    const [Location,setLocation] = useState('')
    const [Error,setError] = useState('')
    const navigate  = useNavigate()
 
   
    const Post_job = async () => {
       
        
        try{
            const res = await axios.post(`${API_URL}/new_job/`,{Title,Company,Description,Salary,Location},{
                withCredentials : true,
                headers : {
                    "Content-Type" : "application/json",
                }
            })
    
            navigate("/Jobs")
    }catch(error){
        
        console.log(Error)
    }}


    return (
        <div className={styles.container}>
            <h1>Post New Job</h1>
            <input className={styles.inputs} type="text" placeholder="Title" value={Title}  onChange={(e) => setTitle(e.target.value) }/><br/>
            <input className={styles.inputs} type="text" placeholder="Company"  value={Company}  onChange={(e) => setCompany(e.target.value) } /><br></br>
             
            <input className={styles.inputs} type="text" placeholder="Salary"  value={Salary}  onChange={(e) => setSalary(e.target.value) } /><br></br>
             <input className={styles.inputs} type="text" placeholder="Location" value={Location}  onChange={(e) => setLocation(e.target.value) }/><br/>
             {/* <input className={styles.inputs} type="text"  /><br/> */}
             <textarea rows={6} onChange={(e) => setDescription(e.target.value) } placeholder="Description" value={Description} 
                 style={{
                 margin: "8px 0",
                 padding: "10px",
                borderRadius: "8px",
                 border: "1px solid #ccc",
                 resize: "none",
                 width : '73%'
              }}></textarea>
           {Error && <p className={styles.errors}>{Error}</p>}
            <button onClick={Post_job} className={styles.PostBtn}>Post Job</button>
        </div>
    )
}