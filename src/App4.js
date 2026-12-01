import "./App.css";
import { ClipLoader } from "react-spinners";

import { useState, useEffect } from "react";
import { getContactsList } from "./api/api";

function App4() {
  const [contacts, setContacts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchData = async () => {
    setIsLoading(true);
    const data = await getContactsList();
    setIsLoading(false);
    setContacts(data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  console.log(contacts);

  return (
    <div className="App">
      <header>
        <h1>Contacts</h1>
      </header>
      <main>
        <ul>
          {isLoading ? (
            <ClipLoader color="#36d7b7" size={40} />
          ) : (
            contacts?.map((contact) => (
              <li key={contact.id}>
                {contact.name} ({contact.phone})
              </li>
            ))
          )}
        </ul>
      </main>
    </div>
  );
}

export default App4;
