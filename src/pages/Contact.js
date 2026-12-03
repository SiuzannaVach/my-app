import { useQuery } from "@tanstack/react-query";
import { getContactsList } from "../api/api";
import { useLocation } from "react-router-dom";

const Contact = () => {
  const { data, isFetching } = useQuery({
    queryKey: ["contactsList"],
    queryFn: getContactsList,
    refetchOnMount: true,
  });

  return (
    <>
      <h1 style={{ textAlign: "center", margin: "24px" }}>Contacts</h1>
      {isFetching ? (
        <p>Loading...</p>
      ) : (
        <ul>
          {data?.map((contact) => (
            <li key={contact.id}>{`${contact.name} ${contact.lastName}`}</li>
          ))}
        </ul>
      )}
    </>
  );
};

export default Contact;
