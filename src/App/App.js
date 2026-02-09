import React, { useState, useRef } from "react";
import styles from "./App.module.css";
import CardList from "../components/CardList/CardList";
import FilterInput from "../components/FilterInput/FilterInput";
import Modal from "../components/Modal/Modal";
import Button from "../components/Layout/Button";
const App = () => {
  const name = "ahmed marey";

  const data = [
    {
      id: 3,
      name: "kimo Marey",
      address: "Cairo, Egypt",
      age: 28,
      phone: "+20 123 456 7890",
      gender: "male",
    },
    {
      id: 4,
      name: "toto Marey",
      address: "Cairo, Egypt",
      age: 28,
      phone: "+20 123 456 7890",
      gender: "female",
    },
  ];

  const inputRef = useRef(null);
  const [status, setStatus] = useState(data);
  const [modalStatus, setModalStatus] = useState(false);

  const [originalStatus, setOriginalStatus] = useState(data);

  const [inputStatus, setInputStatus] = useState(name);

  const [toggleStatus, setToggleStatus] = useState(true);

  const deleteHandler = (e, selectedId) => {
    // console.log("Delete item at index:", index, e);
    // const deletedversion = status.filter((item, i) => i !== index);
    // setStatus(deletedversion);

    // another way

    setStatus((prevStatus) =>
      prevStatus.filter((item) => item.id !== selectedId),
    );
    setOriginalStatus((prevStatus) =>
      prevStatus.filter((item) => item.id !== selectedId),
    );
  };

  const addHandler = (newItem) => {
    newItem.id = Math.max(...status.map((item) => item.id)) + 1;
    setStatus((prevStatus) => [...prevStatus, newItem]);
    setOriginalStatus((prevStatus) => [...prevStatus, newItem]);
  };

  const toggleHandler = () => {
    setToggleStatus((prev) => !prev);
  };

  const filterHandler = (filterText) => {
    console.log("Filtering by:", filterText);

    const filtered = originalStatus.filter((item) =>
      item.name.toLowerCase().includes(filterText.toLowerCase()),
    );
    setStatus(filtered);
  };
  return (
    <>
      <Button onClick={() => setModalStatus(true)}>New Record</Button>

      <div>
        <Button style={{ marginBottom: "100px" }} onClick={toggleHandler}>
          {toggleStatus ? "Hide" : "Show"}
        </Button>

        <div className={toggleStatus ? styles.show : styles.hide}>
          <FilterInput filteration={filterHandler}></FilterInput>

          <CardList itemList={status} deleteHandler={deleteHandler}></CardList>
        </div>
      </div>

      <div>
        <Modal
          addHandler={addHandler}
          status={modalStatus}
          closeModal={() => setModalStatus(false)}
        ></Modal>
      </div>
    </>
  );
};

export default App;
