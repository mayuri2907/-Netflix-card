import React from "react";
import "./NetflixCard.css";

const NetflixCard = ({ img, title, rating, description }) => {
  return (
    <div className="card">
      <img src={img} alt={title} />

      <div className="content">
        <h2>{title}</h2>

        <h3>
          Rating :
          <span
            style={{
              color: rating >= 8.5 ? "green" : "orange",
            }}
          >
            {rating}
          </span>
        </h3>

        <p>{description}</p>

        <button>Watch Now</button>
      </div>
    </div>
  );
};

export default NetflixCard;