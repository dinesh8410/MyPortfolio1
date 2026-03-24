import React from "react";
import "./skills.css";
import UID from "../../../asset/ui-design.png";
import WD from "../../../asset/website-design.png";
import AD from "../../../asset/app-design.png";

const Skill = () => {
  return (
    <section id="skills">
      <span className="skillsTitle">what I do</span>
      <span className="skillsDesc">
        I’m a software engineer passionate about building clean, efficient, and
        user-focused applications. I enjoy solving real-world problems through
        technology and continuous learning. My goal is to create impactful
        solutions that help people and businesses grow.
      </span>
      <div className="skillsBars">
        <div className="skillBar">
          <img src={UID} alt="UI/UX Design" />
          <div className="skillsBarText">
            <h2>UI/UX Design</h2>
            <p>
              Crafting intuitive and engaging user interfaces that enhance user
            </p>
          </div>
        </div>
        <div className="skillBar">
          <img src={WD} alt="Website Design" />
          <div className="skillsBarText">
            <h2>Website Design</h2>
            <p>
              Building responsive and visually appealing websites for diverse
              industries.
            </p>
          </div>
        </div>
        <div className="skillBar">
          <img src={AD} alt="App Design" />
          <div className="skillsBarText">
            <h2>App Design</h2>
            <p>
              Designing user-friendly mobile applications for seamless user
              experiences.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skill;
