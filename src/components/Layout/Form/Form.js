import React from "react";
import styles from "./Form.module.css";

const Form = ({ onSubmit, children }) => {
  return <form onSubmit={onSubmit}>{children}</form>;
};

const Controller = (props) => {
  return <div className={styles.controller}>{props.children}</div>;
};
Form.Controller = Controller;

export default Form;
