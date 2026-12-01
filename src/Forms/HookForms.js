import React from "react";
import { useForm } from "react-hook-form";

const HookForms = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log(data);
  };

  return (
    <div>
      <h1>Форма з використанням React Hook Form</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label htmlFor="name">Ім'я:</label>
          <input
            type="text"
            id="name"
            {...register("name", {
              required: true,
            })}
          />
          {errors.name && <span>Це поле є обов'язковим</span>}
        </div>

        <div>
          <label htmlFor="email">Електронна пошта:</label>
          <input
            type="email"
            id="email"
            {...register("email", {
              required: true,
              pattern: /^\S+@\S+$/i,
            })}
          />
          {errors.email && <span>Введіть коректну електронну пошту</span>}
        </div>

        <button type="submit">Відправити</button>
      </form>
    </div>
  );
};

export default HookForms;
