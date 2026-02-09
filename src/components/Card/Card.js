import React from "react";
import styles from "./Card.module.css";
function Card({ name, address, age, phone, id, gender, deleteHandler }) {
  return (
    <div
      className={styles.card}
      key={id}
      style={
        gender === "female"
          ? { backgroundColor: "#ffe6f0" }
          : { backgroundColor: "#e6f0ff" }
      }
    >
      <div className={styles.deleteBtn} onClick={(e) => deleteHandler(e, id)}>
        x
      </div>
      <div className={styles.info}>
        <span className={styles.label}>Name:</span> {name}
      </div>

      <div className={styles.info}>
        <span className={styles.label}>Address:</span> {address}
      </div>

      <div className={styles.info}>
        <span className={styles.label}>Age:</span> {age}
      </div>

      <div className={styles.info}>
        <span className={styles.label}>Phone:</span> {phone}
      </div>
    </div>
  );
}

export default Card;
