import "./App.css";
import { PacmanLoader } from "react-spinners";
import { useState, useEffect } from "react";
import { useFetch } from "./hooks/useFetch";
import axios from "axios";

axios.defaults.baseURL = "http://localhost:3030/";

function App4() {
  const { data: contacts, isLoading, error } = useFetch("contacts");

  const [data, setData] = useState([]);
  const [isPostLoading, setisPostLoading] = useState(false);

  useEffect(() => {
    setData(contacts);
  }, [contacts]);

  const addContact = async () => {
    setisPostLoading(true);
    const payload = { name: "Ivan", phone: "789-012" };

    const response = await axios.post("contacts", payload);
    setisPostLoading(false);

    setData((prev) => [...prev, response.data]);
  };

  const deleteContact = async (id) => {
    await axios.delete(`contacts/${id}`);
    setData((prev) => prev.filter((item) => item.id !== id));
  };

  const editContact = async (id) => {
    const payload = {
      name: "Kostya",
      lastName: "Skywalker",
      phone: "555-777",
      about: "Lorem ipsum dolor sit amet, consectetur adip",
    };

    const response = await axios.put(`contacts/${id}`, payload);
    setData((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          return response.data;
        }
        return item;
      }),
    );
  };

  if (error) {
    return <div>something went wrong {error}</div>;
  }

  return (
    <div className="App">
      <header>
        <h1>Contacts</h1>
      </header>
      <main>
        <ul>
          {isLoading ? (
            <PacmanLoader color="#ff9900" size={25} />
          ) : (
            data?.map((contact) => (
              <li key={contact.id} style={{ display: "flex", gap: "10px" }}>
                <p>
                  {contact.name} ({contact.phone})
                </p>
                <button onClick={() => deleteContact(contact.id)}>
                  Delete
                </button>
                <button onClick={() => editContact(contact.id)}>Edit</button>
              </li>
            ))
          )}
        </ul>
        <button disabled={isPostLoading} onClick={addContact}>
          {isPostLoading ? "loading..." : "Add"}
        </button>
      </main>
    </div>
  );
}

export default App4;
