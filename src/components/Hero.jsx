import React from "react";
import "../App.css";
import myPic from "../assets/mypic.jpg"
export default function Hero() {
  return (
    <>
    <div id="hero">
    <section className="hero1">
      <h1>Assalam u Alaikum, I'm <span className="highlight">Mahnoor</span></h1>
      <p>A Frontend Developer & Creative Designer</p>
      <button className="btn"><a href="#contact">View My Work</a></button>
    </section> 
    <section className="hero2">
      <img src={myPic} alt="my pic" />
    </section>
    </div>
    </>
  );
}
