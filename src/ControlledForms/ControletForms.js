import React, { useState } from "react";
import TextImputs from "./TextImputs";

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

  return (
    <>
      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", flexDirection: "column" }}
      >
        <TextImputs value={value} setValue={setValue} />
        <Checkbox value={value} setValue={setValue} />
        <div style={{ padding: "20px" }}>
          <input style={{ width: "200px" }} type="submit" />
        </div>
      </form>

      <InputData value={value} />
    </>
  );
};

export default ControletForms;
