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
    title: "Drone Environmental Studies",
    date: "October 10, 2023",
    mediaType: "image",
    description: "Drones make environmental studies easier by quickly capturing precise aerial images.",
    image: projectImage1,
    alt: "Drone conducting an environmental study",
  },
  {
    title: "Offshore Facility Monitoring",
    date: "November 12, 2024",
    mediaType: "image",
    description: "Aerial footage helps monitor offshore facilities and document their condition.",
    image: projectImage2,
    alt: "Aerial view of an offshore facility",
  },
  {
    title: "Drone Monitoring of Offshore Platforms",
    date: "September 11, 2024",
    mediaType: "image",
    description: "Drone imagery and inspections help detect issues and monitor infrastructure conditions.",
    images: [projectImage3, projectImage3b, projectImage3c],
    alt: "Offshore platform viewed by drone",
  },
  {
    title: "Drone Construction Site Progress Monitoring",
    date: "January 5, 2026",
    mediaType: "video",
    description: "Aerial footage documents construction progress and provides a useful overview of the work.",
    video: projectVideo4,
    poster: projectPoster4,
  },
];

function ProjectImageCarousel({ images, alt }) {
  const [activeImage, setActiveImage] = useState(0);
  const showImage = (index) => setActiveImage((index + images.length) % images.length);

  return (
    <div className={styles.carousel} aria-label={alt}>
      <img className={styles.projectImage} src={images[activeImage]} alt={`${alt}, image ${activeImage + 1} of ${images.length}`} draggable={false} onContextMenu={(event) => event.preventDefault()} />
      <button className={`${styles.carouselArrow} ${styles.carouselPrevious}`} type="button" onClick={() => showImage(activeImage - 1)} aria-label="Previous image">‹</button>
      <button className={`${styles.carouselArrow} ${styles.carouselNext}`} type="button" onClick={() => showImage(activeImage + 1)} aria-label="Next image">›</button>
      <div className={styles.carouselDots} aria-label="Choose an image">
        {images.map((image, index) => (
          <button className={`${styles.carouselDot} ${index === activeImage ? styles.activeCarouselDot : ""}`} type="button" key={image} onClick={() => showImage(index)} aria-label={`Show image ${index + 1}`} aria-current={index === activeImage ? "true" : undefined} />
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
          <h2 className={styles.projectsHeading} id="projects-heading">PROJECTS</h2>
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
            <h2 id="footer-links-heading">Links</h2>
            <ul>
              <li>Drone Repair</li>
              <li>Real Estate Promotion</li>
              <li>Visual Inspection</li>
            </ul>
          </section>
          <section className={styles.footerColumn} aria-labelledby="footer-services-heading">
            <h2 id="footer-services-heading">Services</h2>
            <ul>
              <li>Photography</li>
              <li>Video Editing</li>
              <li>Production Management</li>
            </ul>
          </section>
        </div>
      </footer>

    </div>
  );
}

export default Team;


