import { useParams } from "react-router-dom";

export default function Category() {
  const { catId } = useParams();

  return (
    <>
      <h2>Category Sessions</h2>
      <p>Sessions for category: {catId}</p>
    </>
  );
}
