import React, { useEffect, useState } from "react";
import BooknowStyle from "./Booknow.module.css";
import { HiChevronRight } from "react-icons/hi2";
import { HiChevronLeft } from "react-icons/hi2";
import { FaStar } from "react-icons/fa6";
import Actor1 from "../assest/Ginnifer Goodwin.jpg";
import Actor2 from "../assest/jason batman.jpg";
import Actor3 from "../assest/ke huy quan.jpg";
import Actor4 from "../assest/Forture Femster.jpg";
import Actor5 from "../assest/Andy Smaberg.jpg";
import Actor7 from "../assest/Idris Elba.jpg";
import Actor8 from "../assest/Shakira.jpg";
import Actor9 from "../assest/Patrick Warburton.jpg";
import Actor11 from "../assest/Danny Trejo.jpg";
import Actor12 from "../assest/Nate Torrence.jpg";
import Footer from "../Footer/Footer";
import { useParams, useNavigate } from "react-router-dom";
import Movies from "../Movies/Movies";
import axios from "axios";
import { Toaster, toast } from "sonner";
import { FaHeart } from "react-icons/fa";
import { FaRegPlayCircle } from "react-icons/fa";
import Loader from "../loader/Loader";

const Booknow = () => {
  const [bgcolor, setbgcolor] = useState();
  const [loader, setLoader] = useState(false);
  const [date, setDate] = useState();
  const [selectedMovie, setSelectedMovie] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const params = useParams();
  const movies = async () => {
    try {
      console.log(params.id);
      let res = await axios.get(
        "https://ticketbookingwebsite.onrender.com/movies/findOne/" + params.id,
      );
      setSelectedMovie(res.data.data.result);
    } catch (error) {
      console.log(error);
    }
    finally{
      setLoader(true)
    }
  };
  useEffect(() => {
    movies();
  }, [params.id]);
  const selectDate = (id, date) => {
    setbgcolor(id);
    setDate(date);
  };
  const DateSelected = () => {
    if (!date) {
      toast.error("Please select a date");
      return;
    }
    return navigate("/TicketBooking/" + selectedMovie._id + "?date=" + date);
  };
  const actorimg = [
    {
      img: Actor1,
      name: "Ginnifer Goodwin",
    },
    {
      img: Actor2,
      name: "Jason Bateman",
    },
    {
      img: Actor3,
      name: "Ke Huy Quan",
    },
    {
      img: Actor4,
      name: "Fortune Feimster",
    },
    {
      img: Actor5,
      name: "Andy Samberg",
    },
    {
      img: Actor7,
      name: "David Strathairn",
    },
    {
      img: Actor8,
      name: "Idris Elba",
    },
    {
      img: Actor9,
      name: "Shakira",
    },
    ,
    //       {
    //   img:Actor10,
    //   name:'Patrick Warburton'
    // }
    {
      img: Actor11,
      name: "Quinta Brunson",
    },
    {
      img: Actor12,
      name: "Danny Trejo",
    },
  ];
  const dates = ["Thu 19 Jun'26", " Fri 20 Jun'26"];
  return (
    <div className={BooknowStyle.Container}>
      <Toaster
        position="top-center"
        toastOptions={{ style: { zindex: 9999 } }}
      />
      <div className={BooknowStyle.MovieStyle}>
        <div className={BooknowStyle.Image}>
          <img src={selectedMovie.img} alt="" height={"400px"} />
        </div>
        <div className={BooknowStyle.Contant}>
          <h3 style={{ color: "#f84565" }}>{selectedMovie.Language}</h3>
          <h1>{selectedMovie.Title}</h1>
          <p>
            <b>
              <FaStar style={{ color: "#f84565" }} fontSize={"1.2rem"} />{" "}
              {selectedMovie.Rateing} User Rating{" "}
            </b>
          </p>
          <p>{selectedMovie.duration}</p>
          <p>{selectedMovie.Paragragh}</p>
          <div className={BooknowStyle.btnContainer}>
            <a style={{ backgroundColor: " #1E293B", gap: "0.5rem" }}>
              {" "}
              <FaRegPlayCircle /> Watch Trailer
            </a>
            <a href="#Booknow" style={{ backgroundColor: "#f84565" }}>
              Buy Tickets
            </a>
            <button
              style={{
                backgroundColor: "#0b0f1a",
                border: "none",
                cursor: "pointer",
              }}
            >
              <FaHeart style={{ fontSize: "1.5rem" }} />
            </button>
          </div>
        </div>
      </div>
      <div className={BooknowStyle.actorImg}>
        <div className={BooknowStyle.imgHeadling}>
          <h3>Your Favorite Cast</h3>
        </div>
        <div className={BooknowStyle.actorslist}>
          {actorimg.map((id) => (
            <div className={BooknowStyle.actorlist} id="Booknow">
              <img
                src={id.img}
                alt="photo"
                width={"90px"}
                height={"90px"}
                style={{ borderRadius: "50px" }}
              />
              <p>{id.name}</p>
            </div>
          ))}
        </div>
      </div>
      <div className={BooknowStyle.Heading}>
        <h3>ChooseDate</h3>
        <div className={BooknowStyle.Booknow}>
          <div className={BooknowStyle.ChooseDate}>
            <HiChevronLeft />
            {dates.map((date, id) => (
              <button
                key={id}
                className={BooknowStyle.DateBtn}
                onClick={() => selectDate(id, date)}
                style={{
                  backgroundColor: bgcolor == id ? "#f84565" : "transparent",
                  padding: "5px",
                }}
              >
                <b>{date}</b>
              </button>
            ))}

            <HiChevronRight />
          </div>
          <div className={BooknowStyle.Booknowbtn}>
            <button onClick={DateSelected}> Book Now</button>
          </div>
        </div>
      </div>
      <div className={BooknowStyle.Movieslist}>
        <h3>You May Also Like</h3>
        <Movies />
      </div>
      <div className={BooknowStyle.Footer}>
        <Footer />
      </div>
    </div>
  );
};

export default Booknow;
