import Chip from "@mui/material/Chip";
import "./Card.css";

function Card({ data, type }) {
  if (!data) return null; 

  const chipLabel =
    type === "songs"
      ? `${data.likes ?? 0} Likes`
      : `${data.follows ?? 0} Follows`;

  return (
    <div className="card">
      <div className="imageWrapper">
        <img src={data.image} alt={data.title} />

        <Chip
          label={chipLabel}
          className="chip"
        />
      </div>

      <p className="title">{data.title}</p>
    </div>
  );
}

export default Card;