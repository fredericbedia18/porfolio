import styles from "../css/card.module.css";
import SocialIcon from "./SocialIcon";

function Card({
  image,
  name,
  description,
  instaIcon,
  instaLink,
  instaLabel,
  youtubeIcon,
  youtubeLink,
  youtubeLabel,
  twitterIcon,
  twitterLink,
  twitterLabel,
}) {
  return (
    <div className={styles.container}>
      <img src={image} alt={name} className={styles.img} loading='lazy' draggable={false} onContextMenu={(event) => event.preventDefault()} />
      <p className={styles.name}> {name} </p>
      <p className={styles.description}> {description} </p>
      <div className={styles.iconContainer}>
        <SocialIcon icon={instaIcon} link={instaLink} ariaLabel={instaLabel} />
        <SocialIcon
          icon={youtubeIcon}
          link={youtubeLink}
          ariaLabel={youtubeLabel}
        />
        <SocialIcon
          icon={twitterIcon}
          link={twitterLink}
          ariaLabel={twitterLabel}
        />
      </div>
    </div>
  );
}

export default Card;
