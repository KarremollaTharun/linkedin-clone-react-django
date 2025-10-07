import axios from 'axios';
import styles from './Home.module.css'; 
import { useEffect, useState } from 'react';
import like from './like.png';
import comment from './comment.png';
import repeat from './repeat.png';
import send from './send.png';
import Post from './Post';
import thumbup from './thumb-up.png';


export default function Home( {user}) {
   const API_URL = process.env.REACT_APP_API_URL
  const [posts,setPosts] = useState([])
  const [show, setShow] = useState(false)
  const [current_user,setCurrentUser] = useState([])
  const [write,setWrite] = useState(false)
  
const token = localStorage.getItem("token");
const getPosts = async() => {
  const res = await axios.get(`${API_URL}/get_posts/`,
    { headers : {
      'Authorization' : `Bearer ${token}`
    }}
  )
  // console.log(res.data.posts)
setPosts(res.data.posts)
setCurrentUser(res.data.current_user)

}

useEffect(() => {
  getPosts();
},[])

const handleLike = async(post_id)=>{
  try{
  const res = await axios.post(`${API_URL}/like_post`,{post_id},{
    headers : {  
        'Authorization' : `Bearer ${token}`
    }
  })
  console.log(res.data.posts[4].comments)
  setPosts((prevPosts) => 
      prevPosts.map((post)=> post.id === post_id ? {...post, count : post.count+1,liked : true} : post));

}catch(error){
  console.log(error.response.data)  

}}


const handleComment = async() => {
  // const res = await axios.post('http://127.0.0.1:8000/comment/',{'post_id' : 1,'cmnt' : "Great!!"}
    setWrite(true)

}

  return (
    <div className={styles.main}>
      
       <div className={styles.mainheader}>
 
            {current_user?.length > 0  && (<img style={{'borderRadius' : '50%'}} src={`http://127.0.0.1:8000/media/${current_user[0].pic}`}  alt='profile' width={50} height={50}/> )}
            <button className={styles.postInput} onClick={() => setShow(true)}><strong>Start a post</strong></button>
      
       
     {show &&  <><Post /></>}
      

        </div>
      <div className={styles.divs}>
       
        <ul>
          {posts.map((post) => (
            <div key ={post.id} className={post.feed ? styles.PostImage : styles.PostThoughts}>
             <div className={styles.profileCard}>
            <img className={styles.profile} src={`http://127.0.0.1:8000/${post.profile_pic}`}  alt='profile' width={100}/> 
         
            <div>
            <span  style={{'fontWeight' : '500'}} >{post.username}</span>
            <br></br>
            <span style={{'color' : 'gray', 'fontSize' : '12px'}}>{post.created_at}</span>
            </div>
            </div>
            
            <p  style={{'marginLeft' : '10px'}}>{post.caption}</p>
            <div className={styles.Post}>
        {post.feed &&     <li><img  className={styles.image} src={`http://127.0.0.1:8000/${post.feed}`} alt='posted' ></img></li>}
             
            </div>
            
            <div className={styles.icons} >
            
              <p className={styles.icon}>{post.liked ? <img  src={thumbup} width={20}  alt='like'/> : <img  src={like} width={15} onClick={() =>{handleLike(post.id)}} alt='like'/>}<span>{post.count} Like</span></p>
               <p className={styles.icon}><img src={comment} width={20} alt='comment'onClick={handleComment}/><span>comment</span></p>
              <p className={styles.icon}><img src={repeat} width={20} alt='repost'/><span>Repost</span></p>
               <p className={styles.icon}><img src={send} width={15} alt='send' /><span>Send</span></p>
          </div>
             </div>
           
          )
      
  )
        }
        </ul>
        </div>
   
        </div>
   
  );
}
