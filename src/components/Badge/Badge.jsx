import styles from "./Badge.module.css";

function Badge({
  text,
  color = "green",
  size = "medium"
}) {
  return (
    <span
      className={`${styles.badge} ${styles[color]} ${styles[size]}`}
    >
      {text}
    </span>
  );
}

export default Badge;