import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getSingleContact } from "../../api/api";

const SinglContact = () => {
  const { id } = useParams();

  const { data, isFetching } = useQuery({
    queryKey: ["singleContact", id],
    queryFn: () => getSingleContact(id),
  });

  return isFetching ? (
    <p>Loading...</p>
  ) : (
    <div>
      <p>name: {data?.name}</p>
      <p>last name: {data?.lastName}</p>
      <p>about: {data?.about}</p>
    </div>
  );
};

export default SinglContact;
