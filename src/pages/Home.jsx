import { FaLinkedinIn, FaYoutube , FaPhone , FaEnvelope } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import SocialIcon from "../components/SocialIcon";
import styles from "../css/home.module.css";
import heroImage from "../images/drone.png";
import { FaReact, FaNodeJs } from "react-icons/fa";
import { SiJavascript } from "react-icons/si";

function Home() {
  const navigate = useNavigate();
  const handleGoToAbout = () => {
    navigate("/About");
  };

  const handleGoToContact = () => {
    navigate("/contact");
  };

const handleGoToProjet = () => {
    navigate("/team#projets");
  };

  return (
    <div className={styles.container}>
      <div className={styles.subContainer}>
        <div>
          <h2 className={styles.subHeading}>Hey I'm Frederic Bedia </h2>
          <h2 className={styles.heading}>
            <span className={styles.purple}> Professional drone operator & full stack developer </span>
          </h2>
         <p className={styles.infoText}>
  I'm a freelance web developer specializing in{" "}
  <SiJavascript size={20} color="#F7DF1E" />{" "}
  <FaReact size={20} color="#61DAFB" />{" "}
  <FaNodeJs size={20} color="#339933" />
  {" "} & Professional Drone Pilot, passionate about technology, innovation, and creativity.

I build modern web applications and capture breathtaking aerial visuals, blending code, precision, and artistic vision to bring ideas to life.

Code the Future. Capture the World.
</p>
          <div className={styles.btnContainer}>
            <Button text='About Us' onClick={handleGoToAbout} />
            <Button
              text='Contact'
              onClick={handleGoToContact}
              outline={true}
            />
             <Button text='Projects' onClick={handleGoToProjet} />
          </div>
          <div className={styles.iconContainer}>
            <SocialIcon
              icon={<FaLinkedinIn />}
              link='https://www.linkedin.com/in/frederic-bedia-5a9435189/'/>
            <SocialIcon icon={<FaWhatsapp />} link={`https://wa.me/${import.meta.env.VITE_WHATSAPP_NUMBER}`} />
            <SocialIcon icon={<FaYoutube />} link='https://www.youtube.com/@fredericbedia7313' />
            <SocialIcon icon={<FaPhone />} link={`tel:${import.meta.env.VITE_TELEPHONE_NUMBER}`} />
            <SocialIcon icon={<FaEnvelope />} link={`mailto:${import.meta.env.VITE_MAIL}`} />
          </div>
        </div>
        <div>
          <img className={styles.heroImage} src={heroImage} alt='image of portfolio' draggable={false} onContextMenu={(event) => event.preventDefault()} />
        </div>
      </div>
    </div>
  );
}

export default Home;
