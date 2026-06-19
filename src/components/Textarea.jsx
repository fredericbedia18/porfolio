import styles from "../css/input.module.css";

function Textarea({ placeholder, value, setValue, name, id, ariaLabel }) {
  return (
    <textarea
      className={styles.textarea}
      name={name}
      id={id}
      aria-label={ariaLabel}
      placeholder={placeholder}
      value={value}
      onChange={(e) => setValue(e.target.value)}
    ></textarea>
  );
}

export default Textarea;
