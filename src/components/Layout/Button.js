import React from "react";
import styles from "./Button.module.css";
const Button = (props) => {
  return (
    <div>
      <button
        type={props.type || "button"}
        style={props.style}
        className={styles.btn}
        onClick={props.onClick}
      >
        {props.children}
      </button>
    </div>
  );
};

export default Button;
