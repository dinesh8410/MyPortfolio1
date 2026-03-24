import React, { useRef } from "react";
import "./contact.css";
import Walmart from "../../../asset/walmart.png";
import Facebook from "../../../asset/facebook.png";
import Microsoft from "../../../asset/microsoft.png";
import Adobe from "../../../asset/adobe.png";
import FacebookIcon from "../../../asset/facebook-icon.png";
import TwitterIcon from "../../../asset/twitter.png";
import YoutubeIcon from "../../../asset/youtube.png";
import InstagramIcon from "../../../asset/instagram.png";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const form = useRef();
  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", form.current, {
        publicKey: "YOUR_PUBLIC_KEY",
      })
      .then(
        () => {
          console.log("SUCCESS!");
        },
        (error) => {
          console.log("FAILED...", error.text);
        }
      );
  };

  return (
    <section id="contactPage">
      <div id="clients">
        <h1 className="contactPageTitle">My Clients</h1>
        <p className="clientDesc">
          I have had the opportunity to work with a diverse range of clients
          across various industries. Each project has allowed me to expand my
          skills and deliver tailored solutions that meet their unique needs.
        </p>
        <div className="clientsImgs">
          <img src={Walmart} alt="" className="clientImg" />
          <img src={Facebook} alt="" className="clientImg" />
          <img src={Microsoft} alt="" className="clientImg" />
          <img src={Adobe} alt="" className="clientImg" />
        </div>
      </div>
      <div id="contact">
        <h1 className="contactPageTitle">Contact Me</h1>
        {/* <span className="contactDesc">Provide your contact details</span> */}
        <form action="" className="contactForm" ref={form} onSubmit={sendEmail}>
          <input type="text" placeholder="Your Name" className="name" />
          <input
            type="tel"
            placeholder="Your Phone Number"
            className="number"
            maxLength="10"
          />
          <input type="email" placeholder="Your Email" className="email" />
          <textarea
            rows="5"
            placeholder="Your Message"
            className="message"
          ></textarea>
          <button className="submitBtn">Send Message</button>
        </form>
        <div className="links">
          <img src={FacebookIcon} alt="" className="link" />
          <img src={TwitterIcon} alt="" className="link" />
          <img src={YoutubeIcon} alt="" className="link" />
          <img src={InstagramIcon} alt="" className="link" />
        </div>
      </div>
    </section>
  );
};

export default Contact;
