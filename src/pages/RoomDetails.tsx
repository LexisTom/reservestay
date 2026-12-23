import { useParams } from "react-router";

const RoomDetails = () => {
  const { id } = useParams();
  return <h1 className="text-3xl font-bold">Room {id}</h1>;
};

export default RoomDetails;
