import React, { useContext, useEffect, useState } from "react";
import Movies1 from "../assest/Iron Man.jpg";
import Movies2 from "../assest/Spiderman Far From Home.jpg";
import Movies3 from "../assest/The Avengers.jpg";
import Movies4 from "../assest/Captain Marvel.jpg";
import Movies5 from "../assest/Black Panther.jpg";
import Movies6 from "../assest/The Icredible Hulk.jpg";
import Movies7 from "../assest/Thor.jpg";
import Movies8 from "../assest/Avenger endgame.jpg";
import { FaStar } from "react-icons/fa6";
import ListStyle from "./MoviesList.module.css";
import Footer from "../Footer/Footer";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import Loader from "../loader/Loader";

const MoviesList = () => {
  const [movies, setmovies] = useState([]);
  const [loader, setLoader] = useState(false);
  const fetchData = async () => {
    try {
      let res = await axios.get(
        "https://ticketbookingwebsite.onrender.com/movies",
      );
      console.log(res.data.data.result);
      setmovies(res.data.data.result);
    } catch (error) {
      console.log(error);
    }
    finally{
      setLoader(true)
    }
  };
  useEffect(() => {
    fetchData();
  }, []);
  const MovieList = [
    {
      id: 1,
      Language: "ENGLISH",
      Paragragh:
        "Tony Stark is a genius billionaire and weapons manufacturer. During a weapons demonstration in Afghanistan, he is kidnapped by terrorists and seriously injured.",
      img: Movies1,
      Title: "Iron Man",
      duration: "2008 |Superhero | Action | Sci-Fi |2Hr 6min",
      Rateing: "7.9",
    },
    {
      id: 2,
      Language: "ENGLISH",
      Paragragh:
        "After the events of Avengers: Endgame, Peter Parker goes on a school trip to Europe. He wants a normal life and plans to tell MJ that he likes her.",
      img: Movies2,
      Title: "Spider-Man: Far From Home",
      duration: "2019| Action | Fantasy | Sci-Fi |2Hr 59min",
      Rateing: "7.4",
    },
    {
      id: 3,
      Language: "ENGLISH",
      img: Movies3,
      Paragragh:
        "Loki plans to open a portal and bring an alien army called the Chitauri to conquer Earth. At first, the heroes struggle to work as a team, but they finally unite in an epic battle in New York City.",
      Title: "The Avengers",
      duration: "2011| Action | Sci-Fi | Superhero |2Hr 23min",
      Rateing: "8.0",
    },
    {
      id: 4,
      Language: "ENGLISH",
      img: Movies4,
      Paragragh:
        "The story follows Carol Danvers, a former U.S. Air Force pilot who gains powerful cosmic abilities after an accident involving alien technology. She becomes one of the universe’s strongest heroes, Captain Marvel.",
      Title: "Captain Marvel",
      duration: "2019| Action | Adventure | Sci-Fi |2Hr 4min",
      Rateing: "6.8",
    },
    {
      id: 5,
      img: Movies5,
      Language: "ENGLISH",
      Paragragh:
        "After the death of his father, T’Challa returns to the hidden African nation of Wakanda to become king. Wakanda is a technologically advanced country powered by a rare metal called Vibranium.",
      Title: "Black Panther",
      duration: "2018 |Sci-Fi | Action | Adventure|2Hr 14min",
      Rateing: "7.3",
    },
    {
      id: 6,
      img: Movies6,
      Language: "ENGLISH",
      Paragragh:
        "Scientist Bruce Banner is exposed to gamma radiation during an experiment gone wrong. Whenever he becomes angry, he transforms into a powerful green monster called the Hulk.",
      Title: "The Incredible Hulk",
      duration: "2008| Superhero | Action | Sci-Fi| 1Hr 52min",
      Rateing: "6.6",
    },
    {
      id: 5,
      Language: "ENGLISH",
      Paragragh:
        "In the final battle, Thor defeats Malekith and saves the universe, while Loki’s fate takes an unexpected turn.",
      img: Movies7,
      Title: "Thor: The Dark World",
      duration: "2013|Sci-Fi| Action | Adventure|1Hr 52min",
      Rateing: "6.8",
    },
    {
      id: 6,
      img: Movies8,
      Paragragh:
        "After Thanos wipes out half of all life in the universe, the remaining Avengers are broken and defeated.",
      Language: "ENGLISH",
      Title: "Avengers: Endgame:",
      duration: "2019| Adventure | Action | Adventure|3Hr 1min",
      Rateing: "8.4",
    },
  ];

  return (
    <div className={ListStyle.Container}>
      {!loader ? (
        <Loader />
      ) : (
        <div className={ListStyle.Condeinar}>
          <div className={ListStyle.Headling}>
            <h3>Now Showing</h3>
          </div>
          <div className={ListStyle.Movieslist}>
            {movies.map((movie, id) => (
              <div key={id} className={ListStyle.MoviesCard}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "100%",
                  }}
                >
                  <img
                    src={movie.img}
                    alt="Movies"
                    width={"250px"}
                    height={"265px"}
                    style={{ borderRadius: "1rem" }}
                  />
                </div>
                <h3>{movie.Title}</h3>
                <p>{movie.duration}</p>
                <div className={ListStyle.btn}>
                  <button className={ListStyle.Buybtn}>
                    {" "}
                    <Link to={"/BookNow/" + movie._id}> Buy Tickets </Link>
                  </button>
                  <p style={{ fontSize: "1rem" }}>
                    <FaStar style={{ color: "#f84565" }} fontSize={"0.9rem"} />{" "}
                    {movie.Rateing}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      <Footer />
    </div>
  );
};

export default MoviesList;
