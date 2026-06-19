import styles from "../css/input.module.css";

function Input({ type, placeholder, value, setValue, name, id, ariaLabel }) {
  return (
    <input
      className={styles.input}
      type={type}
      name={name}
      id={id}
      aria-label={ariaLabel}
      placeholder={placeholder}
      value={value}
      onChange={(e) => setValue(e.target.value)}
    />
  );
}

export default Input;
                                                                                                                                                  
