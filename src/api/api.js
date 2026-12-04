import axios from "axios";

axios.defaults.baseURL = "http://localhost:3030/";

export const getContactsList = async () => {
  const contacts = await axios.get("contacts");
  return contacts.data;
};

export const addContact = async (payload) => {
  const contacts = await axios.post("contacts", payload);
  return contacts.data;
};

export const getSingleContact = async (id) => {
  const contact = await axios.get(`contacts/${id}`);
  return contact.data;
};

export const getTodos = async () => {
  const res = await axios.get("todos");
  return res.data;
};

export const addTodo = async (newTodo) => {
  const res = await axios.post("todos", newTodo);
  return res.data;
};

export const getSingleTodo = async (id) => {
  const res = await axios.get(`todos/${id}`);
  return res.data;
};

export const updateTodo = async ({ id, title }) => {
  const res = await axios.put(`todos/${id}`, { title });
  return res.data;
};

export const deleteTodo = async (id) => {
  const res = await axios.delete(`todos/${id}`);
  return res.data;
};

export const getAuthStatus = async () => {
  const res = await axios.get("auth");
  return res.data;
};

export const setAuthStatus = async (isAuthenticated) => {
  const res = await axios.put("auth", { isAuthenticated });
  return res.data;
};
export const deleteContact = async (id) => {
  const res = await axios.delete(`contacts/${id}`);
  return res.data;
};
