import { useNavigate } from "react-router-dom";
import styles from "../css/About.module.css";
import aboutImage from "../images/bedia.png";



function About() {
  const softSkills = ["customer relationship", "Creativity", "Organization", "Teamwork", "Problem-solving", "Adaptability", "Time management", "Communication"];

  return (
    <div className={styles.about}>
      <h2 className={styles.title}>
        ABOUT US
        <span className={styles.underline}></span>
      </h2>

      <div className={styles.content}>
        <div className={styles.imageWrapper}>
          <img src={aboutImage} alt="Photo de profil" className={styles.image} />
        </div>

        <div className={styles.textContent}>
          <h3 className={styles.subtitle}>I'm Frederic Bedia</h3>
          <p>
           Freelance web developer passionate about creating polished and functional digital experiences.
          </p>

          <div className={styles.tagContainer}>
            {softSkills.map((skill, index) => (
              <span key={index} className={styles.tag}>
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;