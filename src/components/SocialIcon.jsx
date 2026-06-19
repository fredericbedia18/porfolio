import styles from "../css/icon.module.css";

function SocialIcon({ icon, link, ariaLabel }) {
  return (
    <a
      href={link}
      className={styles.icon}
      target='_blank'
      rel='noreferrer'
      aria-label={ariaLabel}
    >
      {icon}
    </a>
  );
}

export default SocialIcon;
