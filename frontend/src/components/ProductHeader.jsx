import React, { useEffect, useState } from "react";
import noImage from "../img/no-image.png";
import { getRandomBook } from "../services/book.service";

const ProductHeader = ({ selectedBook }) => {
  const [book, setBook] = useState(selectedBook);
  const [loading, setLoading] = useState(true);
  const fallback = noImage;
  const finalImage = book?.cover_image ? book.cover_image : fallback;

  useEffect(() => {
    if (selectedBook) {
      setBook(selectedBook);
      return;
    }

    getRandomBook()
      .then((data) => {
        setBook(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [selectedBook]);

  if (!book) return <div>Loading...</div>;

  return (
    <div className="">
      <div className="">
        <button className="flex items-center gap-6 text-textcolor font-semibold">
          Home
          <svg
            width="9"
            height="16"
            viewBox="0 0 9 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g clipPath="url(#clip0_5005_445)">
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M0.180771 0.180771C0.237928 0.123469 0.305828 0.0780066 0.380583 0.0469869C0.455337 0.0159672 0.535477 0 0.616412 0C0.697347 0 0.777487 0.0159672 0.852241 0.0469869C0.926996 0.0780066 0.994896 0.123469 1.05205 0.180771L8.4358 7.56452C8.4931 7.62168 8.53857 7.68958 8.56959 7.76433C8.60061 7.83909 8.61657 7.91923 8.61657 8.00016C8.61657 8.0811 8.60061 8.16124 8.56959 8.23599C8.53857 8.31074 8.4931 8.37865 8.4358 8.4358L1.05205 15.8196C0.936514 15.9351 0.779809 16 0.616412 16C0.453015 16 0.29631 15.9351 0.180771 15.8196C0.0652316 15.704 0.000322157 15.5473 0.000322157 15.3839C0.000322157 15.2205 0.0652316 15.0638 0.180771 14.9483L7.13011 8.00016L0.180771 1.05205C0.123469 0.994897 0.078006 0.926996 0.0469863 0.852242C0.0159666 0.777487 0 0.697347 0 0.616412C0 0.535478 0.0159666 0.455338 0.0469863 0.380583C0.078006 0.305829 0.123469 0.237928 0.180771 0.180771Z"
                fill="#BDBDBD"
              />
            </g>
            <defs>
              <clipPath id="clip0_5005_445">
                <rect width="9" height="16" fill="white" />
              </clipPath>
            </defs>
          </svg>
          <span className="text-secondtext">Shop</span>
        </button>
      </div>
      <div className="mt-10 flex flex-col justify-start items-start gap-4 h-auto lg:flex-row lg:gap-20">
        <img
          src={finalImage}
          className="w-full h-auto object-cover lg:w-[40rem] lg:h-[40rem]"
          alt=""
          onError={(e) => {
            e.target.src = fallback;
          }}
        />
        <div className="relative flex flex-col justify-between font-normal text-secondtext h-auto lg:h-[40rem]">
          <div className="flex flex-wrap gap-2 text-sm lg:text-lg font-medium text-black">
            {book.tags?.slice(0, 3).map((tag, index) => (
              <p key={index} className="bg-neutral h-fit py-2 px-5 rounded-3xl">
                {tag.name}
              </p>
            ))}
          </div>
          <div className="pt-4 lg:pt-0">
            <h1 className="font-semibold text-textcolor text-4xl mb-2">
              {book.title}
            </h1>
            <h1 className="font-semibold text-textcolor text-2xl mb-2">
              {book.details.price}
            </h1>
            <p className="font-semibold">
              Availability : <span className="text-primary">In Stock</span>
            </p>
          </div>
          <p className="text-gray-600 leading-relaxed max-h-[160px] overflow-y-auto pr-2 lg:max-h-[200px] pt-4 lg:pt-0">
            {book?.summary}
            <span>Author : {book.author.name} </span>
          </p>
          <div className="pt-4 lg:pt-0">
            <p className="font-semibold">
              Pages:{" "}
              <span className="font-normal">{book.details.total_pages}</span>
            </p>
            <p className="font-semibold">
              ISBN: <span className="font-normal">{book.details.isbn}</span>
            </p>
            <p className="font-semibold">
              Publisher: <span className="font-normal">{book.publisher}</span>
            </p>
            <p className="font-semibold">
              Published:{" "}
              <span className="font-normal">{book.details.published_date}</span>
            </p>
          </div>
          <div className="bottom-0 left-0 flex gap-4 pt-4 lg:pt-0 items-center">
            <button className="bg-button px-4 py-3 rounded-xl font-semibold text-white">
              Buy Now
            </button>
            <button className="bg-primary2 rounded-full p-3">
              <svg
                width="25"
                height="25"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M14.0312 2.8125H14.0322C14.612 2.81271 15.1861 2.92807 15.7207 3.15234C16.2555 3.37666 16.74 3.70554 17.1465 4.11914C17.9754 4.96296 18.4395 6.09841 18.4395 7.28125C18.4395 8.46409 17.9754 9.59954 17.1465 10.4434L10 17.6797L2.85449 10.4434C2.02574 9.59956 1.56152 8.46398 1.56152 7.28125C1.56152 6.09852 2.02574 4.96294 2.85449 4.11914C3.26107 3.70576 3.7465 3.37743 4.28125 3.15332C4.81591 2.9293 5.39003 2.81348 5.96973 2.81348C6.54945 2.81351 7.12353 2.92925 7.6582 3.15332C8.19287 3.37741 8.67746 3.70584 9.08398 4.11914L9.08496 4.12012L9.77832 4.82031L10.001 5.04395L10.2227 4.82031L10.916 4.12012L10.918 4.11914C11.324 3.70511 11.808 3.37568 12.3428 3.15137C12.8774 2.92711 13.4515 2.81207 14.0312 2.8125ZM14.0322 3.4375C13.5331 3.43681 13.0387 3.53682 12.5791 3.73145C12.1203 3.9258 11.7049 4.21021 11.3584 4.56836L10.001 5.95215L8.63672 4.55664L8.63574 4.55566C8.28793 4.20158 7.87273 3.92054 7.41504 3.72852C6.95732 3.53652 6.46608 3.43753 5.96973 3.4375C5.47319 3.4375 4.98131 3.53642 4.52344 3.72852C4.06571 3.92058 3.65055 4.20151 3.30273 4.55566C2.58873 5.2806 2.18848 6.25787 2.18848 7.27539C2.18858 8.29272 2.58888 9.26931 3.30273 9.99414H3.30371L9.77832 16.5508L10.001 16.7764L10.2227 16.5508L16.6982 9.99414C17.4122 9.26928 17.8124 8.29283 17.8125 7.27539C17.8125 6.2578 17.4123 5.28062 16.6982 4.55566C16.3507 4.20141 15.9362 3.91953 15.4785 3.72754C15.0207 3.53551 14.5287 3.43715 14.0322 3.4375Z"
                  fill="#BDBDBD"
                  stroke="#252B42"
                  strokeWidth="0.625"
                />
              </svg>
            </button>
            <button className="bg-primary2 rounded-full p-3">
              <svg
                width="25"
                height="25"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M0 1.63333C0 1.46536 0.0667281 1.30427 0.185505 1.1855C0.304281 1.06673 0.465377 1 0.633353 1H2.53341C2.67469 1.00004 2.8119 1.04731 2.92322 1.1343C3.03454 1.22129 3.11357 1.34299 3.14776 1.48007L3.66078 3.53333H18.3672C18.4602 3.53342 18.5521 3.55398 18.6362 3.59356C18.7204 3.63315 18.7948 3.69077 18.8541 3.76235C18.9135 3.83393 18.9564 3.9177 18.9797 4.00772C19.0031 4.09774 19.0063 4.19179 18.9892 4.2832L17.0891 14.4165C17.062 14.5617 16.9849 14.6927 16.8714 14.7871C16.7578 14.8815 16.6148 14.9332 16.4672 14.9333H5.06682C4.91917 14.9332 4.7762 14.8815 4.66263 14.7871C4.54906 14.6927 4.47204 14.5617 4.44487 14.4165L2.54608 4.3022L2.0394 2.26667H0.633353C0.465377 2.26667 0.304281 2.19994 0.185505 2.08117C0.0667281 1.96239 0 1.8013 0 1.63333ZM3.92932 4.8L5.59251 13.6667H15.9415L17.6047 4.8H3.92932ZM6.33353 14.9333C5.66163 14.9333 5.01724 15.2002 4.54214 15.6753C4.06703 16.1504 3.80012 16.7948 3.80012 17.4667C3.80012 18.1385 4.06703 18.7829 4.54214 19.258C5.01724 19.7331 5.66163 20 6.33353 20C7.00543 20 7.64981 19.7331 8.12492 19.258C8.60003 18.7829 8.86694 18.1385 8.86694 17.4667C8.86694 16.7948 8.60003 16.1504 8.12492 15.6753C7.64981 15.2002 7.00543 14.9333 6.33353 14.9333ZM15.2005 14.9333C14.5286 14.9333 13.8842 15.2002 13.4091 15.6753C12.934 16.1504 12.6671 16.7948 12.6671 17.4667C12.6671 18.1385 12.934 18.7829 13.4091 19.258C13.8842 19.7331 14.5286 20 15.2005 20C15.8724 20 16.5168 19.7331 16.9919 19.258C17.467 18.7829 17.7339 18.1385 17.7339 17.4667C17.7339 16.7948 17.467 16.1504 16.9919 15.6753C16.5168 15.2002 15.8724 14.9333 15.2005 14.9333ZM6.33353 16.2C6.66948 16.2 6.99167 16.3335 7.22922 16.571C7.46678 16.8085 7.60023 17.1307 7.60023 17.4667C7.60023 17.8026 7.46678 18.1248 7.22922 18.3623C6.99167 18.5999 6.66948 18.7333 6.33353 18.7333C5.99758 18.7333 5.67539 18.5999 5.43783 18.3623C5.20028 18.1248 5.06682 17.8026 5.06682 17.4667C5.06682 17.1307 5.20028 16.8085 5.43783 16.571C5.67539 16.3335 5.99758 16.2 6.33353 16.2ZM15.2005 16.2C15.5364 16.2 15.8586 16.3335 16.0962 16.571C16.3337 16.8085 16.4672 17.1307 16.4672 17.4667C16.4672 17.8026 16.3337 18.1248 16.0962 18.3623C15.8586 18.5999 15.5364 18.7333 15.2005 18.7333C14.8645 18.7333 14.5423 18.5999 14.3048 18.3623C14.0672 18.1248 13.9338 17.8026 13.9338 17.4667C13.9338 17.1307 14.0672 16.8085 14.3048 16.571C14.5423 16.3335 14.8645 16.2 15.2005 16.2Z"
                  fill="#252B42"
                />
              </svg>
            </button>
            <button className="bg-primary2 rounded-full p-3">
              <svg
                width="25"
                height="25"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12.5 10C12.5 10.663 12.2366 11.2989 11.7678 11.7678C11.2989 12.2366 10.663 12.5 10 12.5C9.33696 12.5 8.70107 12.2366 8.23223 11.7678C7.76339 11.2989 7.5 10.663 7.5 10C7.5 9.33696 7.76339 8.70107 8.23223 8.23223C8.70107 7.76339 9.33696 7.5 10 7.5C10.663 7.5 11.2989 7.76339 11.7678 8.23223C12.2366 8.70107 12.5 9.33696 12.5 10Z"
                  fill="black"
                />
                <path
                  d="M2 10C2 10 5 4.5 10 4.5C15 4.5 18 10 18 10C18 10 15 15.5 10 15.5C5 15.5 2 10 2 10ZM10 13.5C10.9283 13.5 11.8185 13.1313 12.4749 12.4749C13.1313 11.8185 13.5 10.9283 13.5 10C13.5 9.07174 13.1313 8.1815 12.4749 7.52513C11.8185 6.86875 10.9283 6.5 10 6.5C9.07174 6.5 8.1815 6.86875 7.52513 7.52513C6.86875 8.1815 6.5 9.07174 6.5 10C6.5 10.9283 6.86875 11.8185 7.52513 12.4749C8.1815 13.1313 9.07174 13.5 10 13.5Z"
                  fill="black"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductHeader;
