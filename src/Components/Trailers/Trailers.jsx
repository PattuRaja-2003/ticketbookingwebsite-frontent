import React, { useState } from 'react'
import TrailerStyle from './Trailers.module.css'

export const Trailers = () => {
    const[Videos,setVideos]=useState('6aYL1T4J9es')
    console.log(Videos)
    const trailer=[
        "BlcaF4EvKTo",
        "QeVJ9Aw7X2E",
        "3HBv_zRTMYw",
        "7QPLLqIMuZo",
        "je1xB5ColOQ",
    ]
    const getThumbnail = (url) => {
  const id = url.split("v=")[1];
  return `https://img.youtube.com/vi/${id}/maxresdefault.jpg`;
};
  return (
    <div className={TrailerStyle.trailerCondainer}>
        <div className={TrailerStyle.condainer}>
        <iframe 
        src={`https://www.youtube.com/embed/${Videos}/VIDEO_ID`}
        title="Trailer"
        frameBorder="0"
        allow="autoplay; encrypted-media"
        allowFullScreen>
        </iframe>
        </div>
        <div className={TrailerStyle.Videos}>
            {trailer.map((id)=>(
               <img src={getThumbnail(`https://www.youtube.com/watch?v=${id}`)} frameborder="0" width={"150"} onClick={()=>(setVideos(id))}/>
            ))
            }
        </div>
      
    </div>
  )
}
