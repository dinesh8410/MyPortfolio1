import React from "react";
import "./navbar.css";
import logo from "../../public/mybg.png";
import contactImg from "../../asset/contact.png";
import { Link } from "react-scroll";
const Navbar = () => {
  return (
    <nav className="navBar">
      <img src={logo} alt="" className="logo" />
      <div id="deskMenu">
        <Link
          activeClass="active"
          to="intro"
          spy={true}
          smooth={true}
          className="deskMenuItem"
          offset={-100}
        >
          Home
        </Link>
        <Link
          activeClass="active"
          to="skills"
          spy={true}
          smooth={true}
          className="deskMenuItem"
          offset={-80}
        >
          About
        </Link>
        <Link
          activeClass="active"
          to="works"
          spy={true}
          smooth={true}
          className="deskMenuItem"
          offset={-40}
        >
          Portfolio
        </Link>
        <Link
          activeClass="active"
          to="clients"
          spy={true}
          smooth={true}
          className="deskMenuItem"
          offset={-40}
        >
          Clients
        </Link>
      </div>
      <button
        className="deskBtn"
        onClick={() => {
          document
            .getElementById("contact")
            .scrollIntoView({ behavior: "smooth" });
        }}
      >
        <img src={contactImg} alt="" className="deskMenuImg" />
        Contact Me
      </button>
    </nav>
  );
};

export default Navbar;
