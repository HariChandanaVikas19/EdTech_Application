import { FaFacebookSquare } from "react-icons/fa";
import { FaTwitterSquare } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
const Footer = () => {
  return (
    <div className="footer">
      <h1>EduTech</h1>
      <p>VaniVilas , 4th mainblock , Jayanagar , Bangalore</p>
      <p className="footer_links">
        <span>
          <a href="#">PrivacyPolicy</a>
        </span>
        |
        <span>
          <a href="#">Terms&Conditions</a>
        </span>
      </p>
      <section className="icons">
        <a href="#">
          <FaFacebookSquare />
        </a>
        <a href="#">
          <FaTwitterSquare />
        </a>
        <a href="#">
          <FaLinkedin />
        </a>
      </section>
    </div>
  );
};

export default Footer;
