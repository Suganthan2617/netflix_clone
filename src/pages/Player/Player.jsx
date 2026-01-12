import React, { useEffect, useState } from "react";
import "./Player.css";
import back_arrow_icon from "../../assets/back_arrow_icon.png";
import { useNavigate, useParams } from "react-router-dom";
const Player = () => {

//   navigate("/login");   // go to route
// navigate(-1);         // go back
// navigate(1);          // go forward
// navigate(-2) → back two pages
  const navigate = useNavigate();
  //to accues the dynamic value like :id we use useParams 
  const {id} = useParams();
  const [apiData , SetApiData] = useState({
    name:"",
    key:"",
    published_at:"",
    typeof:""
  });
  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI2YWY3YThjN2Y4MDAxNWJlNWZmODgwYzUwNmYxNjA0OSIsIm5iZiI6MTc2NTUyNTM3MC4wMzUsInN1YiI6IjY5M2JjNzdhM2QyYTJjMDE3OGZjNDdlZSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.b2-0AP0NjYTdYrnsFTSihXHxz0As370ySiyk35B9caQ",
    },
  };


  useEffect(()=>{
    fetch(
    `https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`,
    options
  )
    .then((res) => res.json())
    .then((res) => SetApiData(res.results[0]))
    .catch((err) => console.error(err));
  },[])
  return (
    <div className="player">
      <img src={back_arrow_icon}  onClick={()=>{navigate(-2)}}/>
      {/* <iframe> is used to load another webpage/document inside your current page. */}
      <iframe
        width="90% "
        height="90%"
        src={`https://www.youtube.com/embed/${apiData.key}`}
        title="Trailer"
        frameBorder="0"
        allowFullScreen
      ></iframe>
      <div className="player-info">
        <p>{apiData.published_at.slice(0,10)}</p>
        <p>{apiData.name}</p>
        <p>{apiData.typeof}</p>
      </div>
    </div>
  );
};

export default Player;
