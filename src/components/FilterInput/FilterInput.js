import React, { useState } from "react";
import styles from "./FilterInput.module.css";

const FilterInput = ({ filteration }) => {
  const [state, setFilterState] = useState("");

  const filterHandler = (e) => {
    const elemValue = e.target.value;
    setFilterState(elemValue);
    // console.log(state);
    filteration(elemValue);

    // console.log(e.target.value);
  };
  return (
    <input
      type="text"
      placeholder="Filter Name"
      className={styles.filterInput}
      value={state}
      onChange={filterHandler}
    />
  );
};

export default FilterInput;
