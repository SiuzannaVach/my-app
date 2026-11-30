import React, { useState } from "react";

const ControletForms = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
  };

  const handleNameChange = (event) => {
    const name = event.target.value;
    setName(name);
  };

  const handleEmailChange = (event) => {
    const email = event.target.value;
    setEmail(email);
  };
  return (
    <>
      <form onSubmit={handleSubmit}>
        <label htmlFor="firstNmae">Name</label>

        <input
          onChange={handleNameChange}
          type="text"
          name="firstName"
          id="firstName"
        />

        <label htmlFor="email">Email</label>
        <input
          onChange={handleEmailChange}
          type="email"
          name="email"
          id="email"
        />

        <input type="submit" />
      </form>
      <div>
        <p>
          firstNmae: <strong>{name}</strong>
        </p>
        <p>
          email:<strong>{email}</strong>
        </p>
      </div>
    </>
  );
};

export default ControletForms;
