import React from "react";
import "./intro.css";
import bg from "../../../asset/mybg1.png";
import Btn from "../../../asset/hireme.png";
import { Link } from "react-scroll";

const Intro = () => {
  return (
    <section id="intro">
      <div className="introContact">
        <span className="hello">Hello,</span>
        <span className="introText">
          I'm <span className="introName">Dinesh</span>
          <br />
          Website Designer
        </span>
        <p className="introPara">
          I am a skilled web designer with experience in creating <br />
          visually appeling and user friendly websites
        </p>
        <Link>
          <button className="Btn">
            <img src={Btn} alt="Hire Me" className="btnImg" />
            Hire Me
          </button>
        </Link>
      </div>
      <img src={bg} alt="profile" className="bg" />
    </section>
  );
};

export default Intro;
