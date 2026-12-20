import { useEffect } from "react";
import { FaInstagram, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import Card from "../components/Card";
import PageHeader from "../components/PageHeader";
import { teamMembers } from "../data/teamData";
import styles from "../css/team.module.css";
import droneImage from "../images/drone1.png";

const projects = [
  {
    title: "Études environnementales par drone",
    description: "Les drones facilitent les études environnementales en collectant rapidement des images aériennes précises. Ces données aident à observer les sites et à suivre leur évolution.",
    image: droneImage,
    alt: "Drone utilisé pour une étude environnementale",
  },
  {
    title: "Surveillance des stations environnementales par drone",
    description: "La capture aérienne permet de surveiller les installations environnementales et de documenter leur état pour une meilleure gestion des ressources.",
    image: droneImage,
    alt: "Vue aérienne pour la surveillance d’une station environnementale",
  },
  {
    title: "Surveillance par drone des stations d’énergie",
    description: "Les images et inspections par drone permettent de repérer des anomalies et de suivre l’état des infrastructures énergétiques.",
    image: droneImage,
    alt: "Inspection d’une installation énergétique par drone",
  },
  {
    title: "Suivi des chantiers BTP par drone",
    description: "Les prises de vue aériennes documentent l’avancement des chantiers et offrent une vue d’ensemble utile au suivi des travaux.",
    image: droneImage,
    alt: "Vue aérienne d’un chantier BTP",
  },
];

function Team() {
  useEffect(() => {
    if (window.location.hash === "#projets") {
      document.getElementById("projets")?.scrollIntoView({ block: "start" });
    }
  }, []);

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <PageHeader
            heading="Meet the team"
            text="A dedicated group of designers, developers, and strategists shaping powerful digital experiences."
          />
        </div>
      </section>

      <section className={styles.container}>
        <div className={styles.cardContainer}>
          {teamMembers.map((member) => (
            <Card
              key={member.id}
              image={member.image}
              name={member.name}
              description={member.role}
              instaIcon={<FaInstagram />}
              instaLink={member.socialLinks.instagram}
              instaLabel={`${member.name} on Instagram`}
              youtubeIcon={<FaYoutube />}
              youtubeLink={member.socialLinks.youtube}
              youtubeLabel={`${member.name} on YouTube`}
              twitterIcon={<FaXTwitter />}
              twitterLink={member.socialLinks.twitter}
              twitterLabel={`${member.name} on X`}
            />
          ))}
        </div>
      </section>

      <section className={styles.projectsSection} id="projets" aria-labelledby="projects-heading">
        <div className={styles.projectsInner}>
          <h2 className={styles.projectsHeading} id="projects-heading">MEDIA</h2>
          <div className={styles.projectsGrid}>
            {projects.map((project) => (
              <article className={styles.projectCard} key={project.title}>
                <div className={styles.projectImageWrap}>
                  <img className={styles.projectImage} src={project.image} alt={project.alt} draggable={false} onContextMenu={(event) => event.preventDefault()} />
                  <span className={styles.playButton} aria-hidden="true">▶</span>
                </div>
                <h3 className={styles.projectTitle}>{project.title}</h3>
                <p className={styles.projectDate}>À venir</p>
                <p className={styles.projectDescription}>{project.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer className={styles.teamFooter}>
        <div className={styles.footerInner}>
          <section className={styles.footerColumn} aria-labelledby="footer-links-heading">
            <h2 id="footer-links-heading">Liens</h2>
            <ul>
              <li><a href="/reparation-drone">Réparation Drone</a></li>
              <li><a href="/promotion-immobiliere">Promotion Immobilière</a></li>
              <li><a href="/inspection-visuelle">Inspection visuelle</a></li>
            </ul>
          </section>
          <section className={styles.footerColumn} aria-labelledby="footer-services-heading">
            <h2 id="footer-services-heading">Services</h2>
            <ul>
              <li><a href="/photographie">Photographie</a></li>
              <li><a href="/montage-video">Montage Vidéo</a></li>
              <li><a href="/regie-de-prod">Régie de prod</a></li>
            </ul>
          </section>
        </div>
      </footer>
    </div>
  );
}

export default Team;
