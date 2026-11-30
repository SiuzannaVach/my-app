import { useRef } from "react";

const UncontrolledForm = () => {
  const formRef = useRef(null);
  const handleSubmit = (event) => {
    event.preventDefault();

    console.log(formRef.current.email.value);
    console.log(formRef.current.firstName.value);

    formRef.current.reset();
    /*const name = event.target.firstName.value;
    const email = event.target.email.value;
    console.log({ email, name });*/
  };
  return (
    <form ref={formRef} onSubmit={handleSubmit}>
      <label htmlFor="firstNmae">Name</label>

      <input type="text" name="firstName" id="firstName" />

      <label htmlFor="email">Email</label>
      <input type="email" name="email" id="email" />

      <input type="submit" />
    </form>
  );
};

export default UncontrolledForm;
