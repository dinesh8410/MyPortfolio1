import React from "react";
import "./work.css";
import Img1 from "../../../asset/portfolio-1.png";
import Img2 from "../../../asset/portfolio-2.png";
import Img3 from "../../../asset/portfolio-3.png";
import Img4 from "../../../asset/portfolio-4.png";
import Img5 from "../../../asset/portfolio-5.png";
import Img6 from "../../../asset/portfolio-6.png";

const Work = () => {
  return (
    <section id="works">
      <span className="workTitle">Portfolio</span>
      <span className="workDesc">
        I’m a software engineer passionate about building clean, efficient, and
        user-focused applications. I enjoy solving real-world problems through
        technology and continuous learning. My goal is to create impactful
        solutions that help people and businesses grow.
      </span>

      <div className="workImgs">
        <img src={Img1} alt="" className="workImg" />
        <img src={Img2} alt="" className="workImg" />
        <img src={Img3} alt="" className="workImg" />
        <img src={Img4} alt="" className="workImg" />
        <img src={Img5} alt="" className="workImg" />
        <img src={Img6} alt="" className="workImg" />
      </div>
      <button className="workBtn">Load More...</button>
    </section>
  );
};

export default Work;
