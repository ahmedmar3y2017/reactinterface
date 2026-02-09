import React, { useState } from "react";
import Form from "../Layout/Form/Form";
import Button from "../Layout/Button";
import styles from "./AddUser.module.css";

const resetForm = (e) => {
  e.target.reset();
};
const formHandler = (e, addHandler, closeModal, newElm) => {
  e.preventDefault();
  // newElm.name = e.target.name.value;
  // newElm.address = e.target.address.value;
  // newElm.age = e.target.age.value;
  // newElm.phone = e.target.phone.value;
  // newElm.gender = e.target.gender.value;
  console.log(newElm);
  addHandler(newElm);
  // close modal after submit
  resetForm(e);
  closeModal();
};

const AddUser = ({ addHandler, closeModal }) => {
  const [form, setFormState] = useState({
    name: "",
    address: "",
    age: "",
    phone: "",
    gender: "",
  });

  return (
    <Form onSubmit={(e) => formHandler(e, addHandler, closeModal, form)}>
      <Form.Controller>
        <label htmlFor="name">Name:</label>
        <input
          type="text"
          id="name"
          placeholder="Enter your name"
          className={styles["form-input"]}
          value={form.name}
          onChange={(e) => setFormState({ ...form, name: e.target.value })}
        />
      </Form.Controller>
      <Form.Controller>
        <label htmlFor="age">Age:</label>
        <input
          type="text"
          id="age"
          placeholder="Enter your age"
          className={styles["form-input"]}
          value={form.age}
          onChange={(e) => setFormState({ ...form, age: e.target.value })}
        />
      </Form.Controller>

      <Form.Controller>
        <label htmlFor="address">Address:</label>
        <input
          type="text"
          id="address"
          placeholder="Enter your address"
          className={styles["form-input"]}
          value={form.address}
          onChange={(e) => setFormState({ ...form, address: e.target.value })}
        />
      </Form.Controller>

      <Form.Controller>
        <label htmlFor="phone">Phone:</label>
        <input
          type="text"
          id="phone"
          placeholder="Enter your phone number"
          className={styles["form-input"]}
          value={form.phone}
          onChange={(e) => setFormState({ ...form, phone: e.target.value })}
        />
      </Form.Controller>
      <Form.Controller>
        <label htmlFor="gender">Gender:</label>
        <input
          type="text"
          id="gender"
          placeholder="Enter your gender"
          className={styles["form-input"]}
          value={form.gender}
          onChange={(e) => setFormState({ ...form, gender: e.target.value })}
        />
      </Form.Controller>

      <div>
        <Button type="submit"> Save </Button>
        <Button type="reset"> Reset </Button>
      </div>
    </Form>
  );
};

export default AddUser;
