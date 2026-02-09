import React, { useState } from "react";
import ReactDOM from "react-dom";
import styles from "./Modal.module.css";
import AddUser from "../AddUser/AddUser";

const CloseModal = ({ close }) => {
  return (
    <button className={styles["popup-close"]} onClick={close}>
      ×
    </button>
  );
};

const Overlay = ({ children, closeModal }) => {
  return (
    <div className={styles["popup-overlay"]} onClick={closeModal}>
      <div
        className={styles["popup-modal"]}
        onClick={(e) => e.stopPropagation()}
      >
        <CloseModal close={closeModal}></CloseModal>
        {children}
      </div>
    </div>
  );
};

function Modal({ addHandler, status, closeModal }) {
  return ReactDOM.createPortal(
    <>
      {status && (
        <>
          <Overlay closeModal={closeModal}>
            <AddUser addHandler={addHandler} closeModal={closeModal}></AddUser>
          </Overlay>
        </>
      )}
    </>,
    document.getElementById("modal-root"),
  );
}

export default Modal;
