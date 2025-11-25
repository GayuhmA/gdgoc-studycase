import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import ProductHeader from "./components/ProductHeader";
import Card from "./components/Card";
import { getBooks, getBooksByFilter } from "./services/book.service";

function App() {
  const [books, setBooks] = useState([]);
  const [readingList, setReadingList] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedBook, setSelectedBook] = useState(null);
  const itemsPerPage = 8;

  useEffect(() => {
    getBooks()
      .then((response) => {
        if (response && response.books) {
          setBooks(response.books);
        } else {
          console.error("Invalid response structure", response);
        }
      })
      .catch((error) => {
        console.error("Failed to fetch books", error);
      });

    getBooksByFilter({ genre: "Fantasy", sort: "newest", page: 1 }).then(
      (response) => {
        if (response && response.books) {
          setReadingList(response.books.slice(0, 4));
        }
      }
    );
  }, []);

  const totalPages = Math.ceil(books.length / itemsPerPage);
  const paginatedBooks = books.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  return (
    <div className="bg-lightgray">
      <Navbar />

      {/* Product header section */}
      <div className="h-auto top-0 px-7 pt-[130px] font-bold lg:px-72 lg:pt-[180px]">
        <ProductHeader selectedBook={selectedBook}/>
      </div>

      {/* Reading list section */}
      <div className="h-auto px-7 pt-16 pb-10 lg:px-72 lg:mt-10">
        <h1 className="text-2xl font-semibold border-b-2 border-lightgray2 pb-4 lg:text-3xl">
          Your Reading List
        </h1>
        <div className="flex gap-10 mt-6 overflow-x-auto whitespace-nowrap scrollbar-hide px-1 lg:justify-between">
          {readingList.map((book) => (
            <Card
              key={book._id}
              title={book.title}
              coverImage={book.cover_image}
              author={book.author.name}
              category={book.category.name}
              price={book.details.price}
              onClick={() => { setSelectedBook(book); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            />
          ))}
        </div>
      </div>

      {/* Books for you section */}
      <div className="h-auto px-7 py-10 lg:px-72 lg:py-16">
        <h1 className="text-2xl font-semibold border-b-2 border-lightgray2 pb-4 lg:text-3xl">
          Books for You
        </h1>
        <div className="mt-6 px-1 flex gap-10 overflow-x-auto whitespace-nowrap scrollbar-hide md:grid md:grid-cols-4 md:gap-10 md:overflow-visible md:whitespace-normal lg:justify-between">
          {paginatedBooks.map((book) => (
            <Card
              key={book._id}
              title={book.title}
              coverImage={book.cover_image}
              author={book.author.name}
              category={book.category.name}
              price={book.details.price}
              onClick={() => { setSelectedBook(book); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            />
          ))}
        </div>
        <div className="hidden md:flex justify-center mt-6">
          {Array.from({ length: totalPages }, (_, index) => (
            <button
              key={index}
              onClick={() => handlePageChange(index + 1)}
              className={`px-4 py-2 mx-1 border rounded ${
                currentPage === index + 1
                  ? "bg-blue-500 text-white"
                  : "bg-gray-200"
              }`}
            >
              {index + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
