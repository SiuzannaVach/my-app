import { Fragment } from "react";
import { useQuery } from "@tanstack/react-query";
import { getContactsList } from "../api/api";
import { Link, useLocation } from "react-router-dom";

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
            <Fragment key={contact.id}>
              <li key={contact.id}>{`${contact.name} ${contact.lastName}`}</li>
              <Link style={{ color: "blue" }} to={`contacts/${contact.id}`}>
                Whatch about this contact
              </Link>
            </Fragment>
          ))}
        </ul>
      )}
    </>
  );
};

export default Contact;
