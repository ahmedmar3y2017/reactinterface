import React from "react";
import Card from "../Card/Card";

const CardList = ({ itemList, deleteHandler }) => {
  return itemList.map(({ id, ...otherProps }) => (
    <Card key={id} {...otherProps} id={id} deleteHandler={deleteHandler}></Card>
  ));
};

export default CardList;
