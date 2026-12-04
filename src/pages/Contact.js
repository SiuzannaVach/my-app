import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getContactsList, addContact, deleteContact } from "../api/api";
import { Link } from "react-router-dom";

const deleteBtnStyle = {
  margin: "0 12px",
  padding: "6px 14px",
  background: "linear-gradient(135deg, #f8bbd0 0%, #f48fb1 50%, #f8bbd0 100%)",
  color: "#2c2c32",
  fontWeight: "600",
  border: "1px solid rgba(255, 255, 255, 0.8)",
  borderRadius: "6px",
  boxShadow: "0 4px 12px rgba(244, 143, 177, 0.35)",
  cursor: "pointer",
};

const addBtnStyle = {
  marginTop: "15px",
  padding: "9px 18px",
  backgroundColor: "#2c2c32",
  color: "white",
  border: "none",
  borderRadius: "6px",
  boxShadow: "0 4px 12px rgba(44, 44, 50, 0.25)",
  cursor: "pointer",
};

const Contact = () => {
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [lastName, setLastName] = useState("");
  const queryClient = useQueryClient();

  const { data, isFetching } = useQuery({
    queryKey: ["contactsList"],
    queryFn: getContactsList,
  });

  const deleteMutation = useMutation({
    mutationFn: deleteContact,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["contactsList"] }),
  });

  const addMutation = useMutation({
    mutationFn: addContact,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["contactsList"] });
      setName("");
      setLastName("");
      setShowForm(false);
    },
  });

  const handleCreate = (e) => {
    e.preventDefault();
    if (!name.trim() || !lastName.trim()) return;
    addMutation.mutate({ name, lastName, about: "New contact" });
  };

  return (
    <div style={{ maxWidth: "500px", margin: "0 auto" }}>
      <h1 style={{ textAlign: "center" }}>Contacts</h1>

      {isFetching ? (
        <p>Loading...</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {data?.map((contact) => (
            <li
              key={contact.id}
              style={{
                display: "flex",
                alignItems: "center",
                marginBottom: "12px",
              }}
            >
              <span
                style={{
                  minWidth: "150px",
                  fontWeight: "700",
                  fontSize: "16px",
                  color: "#2c2c32",
                }}
              >
                {`${contact.name} ${contact.lastName}`}
              </span>
              <button
                style={deleteBtnStyle}
                onClick={() => deleteMutation.mutate(contact.id)}
              >
                Delete contact
              </button>
              <Link style={{ color: "#2c2c32" }} to={`/contacts/${contact.id}`}>
                click to check details
              </Link>
            </li>
          ))}
        </ul>
      )}

      {!showForm ? (
        <button style={addBtnStyle} onClick={() => setShowForm(true)}>
          Add new contact
        </button>
      ) : (
        <form onSubmit={handleCreate} style={{ marginTop: "15px" }}>
          <input
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{ padding: "6px", marginRight: "8px" }}
          />
          <input
            placeholder="Last name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            style={{ padding: "6px", marginRight: "8px" }}
          />
          <button type="submit" style={addBtnStyle}>
            Save
          </button>
        </form>
      )}
    </div>
  );
};

export default Contact;
