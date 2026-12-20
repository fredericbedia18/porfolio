import { useEffect, useState } from "react";
import { FaInstagram, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import Card from "../components/Card";
import PageHeader from "../components/PageHeader";
import { teamMembers } from "../data/teamData";
import styles from "../css/team.module.css";
import projectImage1 from "../images/5.jpg";
import projectImage2 from "../images/base-annexe.jpg";
import projectImage3 from "../images/plateforme baleine.png";
import projectImage3b from "../images/1.jpg";
import projectImage3c from "../images/2.jpg";
import projectPoster4 from "../images/3.jpg";
import projectVideo4 from "../images/v1.mp4";

const projects = [
  {
    title: "Etudes environnementales par drone",
    date: "10 octobre 2023",
    mediaType: "image",
    description: "Les drones facilitent les etudes environnementales en collectant rapidement des images aeriennes precises.",
    image: projectImage1,
    alt: "Etude environnementale par drone",
  },
  {
    title: "Surveillance des installations maritimes",
    date: "12 novembre 2024",
    mediaType: "image",
    description: "La capture aerienne permet de surveiller les installations et de documenter leur etat.",
    image: projectImage2,
    alt: "Vue aerienne d'une installation maritime",
  },
  {
    title: "Surveillance par drone des plateformes maritimes",
    date: "11 septembre 2024",
    mediaType: "image",
    description: "Les images et inspections par drone permettent de reperer des anomalies et de suivre l'etat des infrastructures.",
    images: [projectImage3, projectImage3b, projectImage3c],
    alt: "Plateforme maritime observée par drone",
  },
  {
    title: "Suivi des chantiers BTP par drone",
    date: " 5 janvier 2026 ",
    mediaType: "video",
    description: "Les prises de vue aeriennes documentent lavancement des chantiers et offrent une vue d'ensemble utile au suivi des travaux.",
    video: projectVideo4,
    poster: projectPoster4,
  },
];

function ProjectImageCarousel({ images, alt }) {
  const [activeImage, setActiveImage] = useState(0);
  const showImage = (index) => setActiveImage((index + images.length) % images.length);

  return (
    <div className={styles.carousel} aria-label={alt}>
      <img className={styles.projectImage} src={images[activeImage]} alt={`${alt}, image ${activeImage + 1} sur ${images.length}`} draggable={false} onContextMenu={(event) => event.preventDefault()} />
      <button className={`${styles.carouselArrow} ${styles.carouselPrevious}`} type="button" onClick={() => showImage(activeImage - 1)} aria-label="Image precedente">‹</button>
      <button className={`${styles.carouselArrow} ${styles.carouselNext}`} type="button" onClick={() => showImage(activeImage + 1)} aria-label="Image suivante">›</button>
      <div className={styles.carouselDots} aria-label="Choisir une image">
        {images.map((image, index) => (
          <button className={`${styles.carouselDot} ${index === activeImage ? styles.activeCarouselDot : ""}`} type="button" key={image} onClick={() => showImage(index)} aria-label={`Afficher l’image ${index + 1}`} aria-current={index === activeImage ? "true" : undefined} />
        ))}
      </div>
    </div>
  );
}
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
                  {project.mediaType === "video" ? (
                    <video className={styles.projectImage} src={project.video} poster={project.poster} controls controlsList="nodownload noplaybackrate" disablePictureInPicture playsInline aria-label={project.title} onContextMenu={(event) => event.preventDefault()} />
                  ) : project.images ? (
                    <ProjectImageCarousel images={project.images} alt={project.alt} />
                  ) : (
                    <img className={styles.projectImage} src={project.image} alt={project.alt} draggable={false} onContextMenu={(event) => event.preventDefault()} />
                  )}
                </div>
                <h3 className={styles.projectTitle}>{project.title}</h3>
                <p className={styles.projectDate}>{project.date}</p>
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
              <li>R&eacute;paration de drones</li>
              <li>Promotion immobili&egrave;re</li>
              <li>Inspection visuelle</li>
            </ul>
          </section>
          <section className={styles.footerColumn} aria-labelledby="footer-services-heading">
            <h2 id="footer-services-heading">Services</h2>
            <ul>
              <li>Photographie</li>
              <li>Montage vid&eacute;o</li>
              <li>R&eacute;gie de production</li>
            </ul>
          </section>
        </div>
      </footer>

    </div>
  );
}

export default Team;


