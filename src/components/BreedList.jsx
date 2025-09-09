import React from "react";
import BreedCard from "./BreedCard";

const BreedList = ({ breeds }) => {
  if (!breeds || breeds.length === 0) {
    return <div className="text-center text-gray-500 mt-8">No breeds found.</div>;
  }

  return (
    <div className="flex flex-wrap justify-center gap-4 mt-8">
      {breeds.map((breed) => {
        const attr = breed.attributes || {};
        return (
          <BreedCard
            key={breed.id}
            name={breed.attributes?.name}
            description={attr.description}
            lifespan={attr.life?.min && attr.life?.max ? `${attr.life.min} - ${attr.life.max} years` : "Unknown"}
            weight={attr.weight?.imperial ? attr.weight.imperial + " lbs" : "Unknown"}
            hypoallergenic={attr.hypoallergenic}
          />
        );
      })}
    </div>
  );
};

export default BreedList;
