import React from 'react'
import {useNavigate,useParams} from 'react-router-dom'
import Data from '../Data' 

const Details = () => {
    const {id}=useParams()
    const navigate = useNavigate()
    const post=Data.find((item)=>item.id===parseInt(id, 10))

    if (!post) {
      return (
        <>
        <div>Details</div>
        <button onClick={() => navigate(-1)}>Back</button>
        <p>Post not found.</p>
        </>
      )
    }

  return (
    <>
    <div>Details</div>
    <button onClick={() => navigate(-1)}>Back</button>
    <div>
         <h1>{post.title}</h1>
        <img src={post.img_url}/>
        <p>{post.description}</p>
    </div>
    </>
  )
}

export default Details 
