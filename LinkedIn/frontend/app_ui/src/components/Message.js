import { useLocation } from "react-router-dom";
import { useState,useEffect } from "react";
import styles from "./Message.module.css";
import Cookies from 'js-cookie';
import axios from "axios";
import { useRef } from "react";

const token = localStorage.getItem("token");

export default function Message() {
   const API_URL = process.env.REACT_APP_API_URL
    const [message,setMessage] = useState('')
    const location = useLocation();
    const { user,current_user } = location.state || {};
    const [old_msgs,setOldMsgs] = useState([])
 

    const display_Msgs = async() => {
        const res = await axios.get('http://127.0.0.1:8000/display_Msgs/',{ params : {receiver : user.id},
        headers : {
          'Authorization' : `Bearer ${token}`
        }})

        setOldMsgs(res.data.output)
    }
   useEffect(() => {
    display_Msgs(); 

    const interval = setInterval(() => {
      display_Msgs();
    }, 3000);

    return () => clearInterval(interval);
  }, [user.id]);

    const handleSend = async(receiver) => {
        if (message.trim() === ""){
            return;
        }
        try {
      
        const res = await axios.post(`${API_URL}/send_message/`,{receiver,message},{
           withCredentials : true,
                    headers : {
                        "Content-Type" : "application/json",
                        // "X-CSRFToken": csrfToken,
                          'Authorization' : `Bearer ${token}`
                    }
        } )
        display_Msgs();
        setMessage("")
    }catch(error){
        console.log("errorrr : ",error)
    }}

        const handleChange = async(e) =>{
            setMessage(e.target.value)

        }
        const messagesEndRef = useRef(null);

useEffect(() => {
  messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
}, [old_msgs]);

    return (
    <div className={styles.msgsDiv}>
     
        {user ? (
            <div className={styles.profile}>
            <img style = {{'borderRadius':'50%' ,'marginRight' : '20px'}}src={`${API_URL}${user.pic}`} alt="profile" width={60} height={60}/>
            <h2 style = {{'padding':'0px'}}>{user.username}</h2>
            </div> ) : (
                <>
                <p>No user data</p>
                </>
            )
          }

       <ul>
  {old_msgs.map((msg) => {
    const isSender = current_user === msg.sender_id;
    return (
      <div 
        key={msg.id} 
        className={`${styles.messageRow} ${isSender ? styles.senderRow : styles.receiverRow}`}
      >
        <li className={isSender ? styles.sender : styles.receiver}>
          {msg.message}
          <div className={styles.time}>{msg.timestamp.slice(11, 16)}</div>
        </li>
      </div>
    );
  })}
  <div ref={messagesEndRef}></div>
</ul>


          <div className={styles.sendDiv}>
          <input className={styles.inputmsg} type="text"  placeholder="send message" value={message} onChange={(e) => setMessage(e.target.value)} />
          <button  className={styles.sendButton} onClick={() => {handleSend(user.id); display_Msgs(user.id); }}>Send</button>
          </div>
    </div>
    )
}