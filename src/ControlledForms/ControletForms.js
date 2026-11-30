import React, { useState } from "react";

const ControletForms = () => {
  const [value, setValue] = useState({
    name: "",
    email: "",
    checkbox: false,
  });

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log(value);
  };

  const handleNameChange = (event) => {
    const name = event.target.value;
    setValue((prevState) => ({ ...prevState, name }));
  };

  const handleEmailChange = (event) => {
    const email = event.target.value;
    setValue((prevState) => ({ ...prevState, email }));
  };

  const handleCheckboxChange = (event) => {
    const checkbox = event.target.checked;
    setValue((prevState) => ({ ...prevState, checkbox }));
  };

  return (
    <>
      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", flexDirection: "column" }}
      >
        <div style={{ padding: "20px" }}>
          <label style={{ marginRight: "10px" }} htmlFor="firstName">
            Name
          </label>
          <input
            onChange={handleNameChange}
            value={value.name}
            type="text"
            name="firstName"
            id="firstName"
          />
        </div>

        <div style={{ padding: "20px" }}>
          <label style={{ marginRight: "10px" }} htmlFor="email">
            Email
          </label>
          <input
            onChange={handleEmailChange}
            value={value.email}
            type="email"
            name="email"
            id="email"
          />
        </div>

        <div style={{ padding: "20px" }}>
          <label style={{ marginRight: "10px" }} htmlFor="checkbox">
            Checkbox
          </label>
          <input
            onChange={handleCheckboxChange}
            value={value.checkbox}
            checked={value.checkbox}
            type="checkbox"
            name="checkbox"
            id="checkbox"
          />
        </div>

        <div style={{ padding: "20px" }}>
          <input style={{ width: "200px" }} type="submit" />
        </div>
      </form>

      <div>
        <p>
          firstName: <strong>{value.name}</strong>
        </p>
        <p>
          email: <strong>{value.email}</strong>
        </p>
        <p>
          checkbox: <strong>{value.checkbox.toString()}</strong>
        </p>
      </div>
    </>
  );
};

export default ControletForms;
