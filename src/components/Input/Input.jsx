import styles from "./Input.module.css";

function Input({
  label,
  placeholder,
  type = "text",
  error,
  value,
  onChange
}) {
  return (
    <div className={styles.container}>
      <label>{label}</label>

      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />

      {error && <p>{error}</p>}
    </div>
  );
}

export default Input;