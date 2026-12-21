import styles from "../css/About.module.css";
import aboutImage from "../images/drone1.png";
import { FaLightbulb, FaUsers, FaChartLine , FaDraftingCompass } from 'react-icons/fa';
import { FaReact, FaNodeJs } from "react-icons/fa";
import { SiJavascript } from "react-icons/si";
import { TbDrone } from "react-icons/tb";


function About() {
  const softSkills = ["customer relationship", "Creativity", "Organization", "Teamwork", "Problem-solving", "Adaptability", "Time management", "Communication" , "carrying out the work", "Project Management"];

  const skills = [
    { name: "Creativity", icon: <FaLightbulb />, level: 92 },
    { name: "Customer Relations", icon: <FaUsers />, level: 90 },
    { name: "Project Management", icon: <FaChartLine />, level: 85 },
    { name: "carrying out the work", icon: <FaDraftingCompass />, level: 100 }
  ];

  return (
    <div className={styles.about}>
      {/* --- Section À propos --- */}
      <h2 className={styles.title}>
        ABOUT US
        <span className={styles.underline}></span>
      </h2>
      <div className={styles.content}>
        <div className={styles.imageWrapper}>
          <img src={aboutImage} alt="Profile photo" className={styles.image} draggable={false} onContextMenu={(event) => event.preventDefault()} />
        </div>

        <div className={styles.textContent}>
          <h3 className={styles.subtitle}>Building Digital Experiences & Capturing the World from Above</h3>
          <p>
            I'm a Full Stack Developer & Professional Drone Pilot, passionate about technology, innovation, and creativity.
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

      {/* --- Section Compétences --- */}
      <div className={styles.skillsSection}>
        <h2 className={styles.title}>
          COMPETENCES
          <span className={styles.underline}></span>
        </h2>

        <div className={styles.skillsContent}>
          <div className={styles.leftColumn}>
            <h3 className={styles.subtitle}>Know-how</h3>
            <p>
              I specialize in the React ecosystem where I like to structure each interface into reusable and maintainable components. I strive to create smooth and intuitive user experiences, with a focus on performance and responsiveness. My goal is to transform ideas into functional and aesthetic web applications, while staying on top of the latest trends and technologies in web development.
            
            </p>

            <div className={styles.skillsList}>
              {skills.map((skill, index) => (
                <div key={index} className={styles.skillRow}>
                  <div className={styles.skillLabel}>
                    <span className={styles.icon}>{skill.icon}</span>
                    <span>{skill.name}</span>
                  </div>

                  <div className={styles.progressBarBg}>
                    <div
                      className={styles.progressBarFill}
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>

                  <span className={styles.percentage}>{skill.level}%</span>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.formationCard}>
            <span className={styles.formationLabel}>EDUCATION</span>
            <h3 className={styles.formationTitle}>Application Development & E-Service <SiJavascript size={20} color="#F7DF1E" />{" "}
              <FaReact size={20} color="#61DAFB" />{" "}
              <FaNodeJs size={20} color="#339933" />  {" "}
              Drone Pilot {" "} <TbDrone size={32} color="#F7DF1E" />
              </h3>
            <p className={styles.formationText}>
              BACHELOR's Degree in Web Development, MASTER's Degree in Cybersecurity & IT in progress
            </p>
            <p className={styles.formationText}>
              professional drone operator certification
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
