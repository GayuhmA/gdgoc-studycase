import React from "react";
import noImage from "../img/no-image.png";

const Card = ({ title, coverImage, author, category, price, onClick }) => {
  const fallback = noImage;
  const finalImage = coverImage ? coverImage : fallback;

  return (
    <div className="h-[400px] w-[240px] flex-none mt-4 relative overflow-hidden lg:h-[500px] lg:w-[290px] cursor-pointer" onClick={onClick}>
      <div
        className="absolute inset-0 bg-cover bg-center blur-md"
        style={{ backgroundImage: `url(${finalImage})` }}
      ></div>

      <div className="relative z-10 flex justify-center items-center h-[240px] lg:h-[340px]">
        <img
          src={finalImage}
          className="object-contain max-h-full max-w-full"
          alt={title}
          onError={(e) => {
            e.target.src = fallback;
          }}
        />
      </div>

      <div className="relative z-10 bg-white h-[160px] w-full p-6 font-semibold flex flex-col justify-between">
        <p className="text-xl text-textcolor truncate" title={title}>{title}</p>
        <p className="text-secondtext truncate" title={`${author} - ${category}`}>
          {author} - {category}
        </p>
        <p className="text-xl text-secondarycolor1">{price}</p>
      </div>
    </div>
  );
};

export default Card;
