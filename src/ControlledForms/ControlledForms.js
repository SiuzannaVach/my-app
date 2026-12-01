import React, { useState } from "react";
import TextImputs from "./TextImputs";
import RadioButton from "./RadioButton";
import Checkbox from "./Checkbox";
import InputData from "./InputData";
import CustomSelect from "./CustomSelect";

const ControletForms = () => {
  const [value, setValue] = useState({
    name: "",
    email: "",
    checkbox: false,
    radio: "",
    select: "",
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
        <RadioButton value={value} setValue={setValue} />
        <CustomSelect value={value} setValue={setValue} />
        <div style={{ padding: "20px" }}>
          <input style={{ width: "200px" }} type="submit" />
        </div>
      </form>

      <InputData value={value} />
    </>
  );
};

export default ControletForms;
