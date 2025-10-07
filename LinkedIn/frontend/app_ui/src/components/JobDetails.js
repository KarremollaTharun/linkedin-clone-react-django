import axios from "axios";
import Cookies from 'js-cookie';
import { useState, useEffect } from "react";
import styles from "./JobDetails.module.css";
import { useLocation } from "react-router-dom";

const token = localStorage.getItem("token"); 

export default function JobDetails(props){
   const API_URL = process.env.REACT_APP_API_URL
        const location = useLocation();
        const [Job,setJob] = useState([])
        const [applied,setApplied] = useState(false)
  

       const applyForJobs = async(jobId) => {

        try{
      
        const res = await axios.post(`${API_URL}/apply/`,{jobId},{
            withCredentials : true,
            headers: {
          "Content-Type": "application/json",
            'Authorization' : `Bearer ${token}`
        },
        })
        setApplied(res.data.applied)
        }catch(error){
        console.log("error occurred : ",error)
    }
    }

        const fetch_job = async () => {
            
            const res = await axios.get(`${API_URL}/fetch_jobs`,{params : {jobid : props.JobId},
            headers : {
                   'Authorization' : `Bearer ${token}`
            }})
      
            setJob(res.data.jobs)
            setApplied(res.data.is_applied)
        }


      useEffect(() => {
 fetch_job();

   },[props.JobId]);

    if (!Job) {
    return <p>Loading...</p>; 
  }
    return (
        <div className={styles.jobDiv}>
            { Job && <>
            <h2>{Job[0]?.title}</h2>
            <p>Company : {Job[0]?.company}</p>
             
                <p>Salary : {Job[0]?.salary}</p>
                  <p>Location : {Job[0]?.location}</p>
                  </>}
           <button onClick={() => applyForJobs(Job[0].id)} className={applied ? styles.appliedBtn : styles.applyBtn} disabled={applied}>{ applied ? "Applied" : "Apply"} </button>
           <button className={styles.saveBtn}>Save</button>
               <h2>About the Job</h2> 
            <p>{Job[0]?.description}</p>
        </div>

        
     
    )
}