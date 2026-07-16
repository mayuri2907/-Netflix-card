import React from "react";
import NetflixCard from "./component/NetflixCard";
import data from "./component/Data";

const App = () => {
  return (
    <div
      style={{
        display: "flex",
        gap: "20px",
        justifyContent: "center",
        flexWrap: "wrap",
      }}
    >
      {data.map((movie) => (
        <NetflixCard
          key={movie.id}
          img={movie.img}
          title={movie.title}
          rating={movie.rating}
          description={movie.description}
        />
      ))}
    </div>
  );
};

export default App;