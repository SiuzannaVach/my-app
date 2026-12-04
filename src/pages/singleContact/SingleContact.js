import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getSingleContact } from "../../api/api";

const cardStyle = {
  maxWidth: "420px",
  margin: "40px auto",
  padding: "28px 32px",
  background: "linear-gradient(145deg, #ffffff 0%, #fdf2f8 100%)",
  border: "1px solid #f4a2b8",
  borderTop: "5px solid #2c2c32",
  borderRadius: "16px",
  boxShadow: "0 12px 28px rgba(44, 44, 50, 0.12)",
  color: "#2c2c32",
  fontSize: "17px",
  lineHeight: "1.6",
};

const btnStyle = {
  marginTop: "20px",
  padding: "9px 18px",
  backgroundColor: "#2c2c32",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};

const SinglContact = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data, isFetching } = useQuery({
    queryKey: ["singleContact", id],
    queryFn: () => getSingleContact(id),
  });

  return isFetching ? (
    <p style={{ textAlign: "center", marginTop: "40px" }}>Loading...</p>
  ) : (
    <div style={cardStyle}>
      <h2 style={{ marginTop: 0, marginBottom: "16px", textAlign: "center" }}>
        Information about {data?.name} {data?.lastName}
      </h2>

      <p>
        <strong>Name:</strong> {data?.name}
      </p>
      <p>
        <strong>Last name:</strong> {data?.lastName}
      </p>
      <p>
        <strong>About:</strong> {data?.about}
      </p>

      <button style={btnStyle} onClick={() => navigate("/contact")}>
        ← Back to Contacts
      </button>
    </div>
  );
};

export default SinglContact;
