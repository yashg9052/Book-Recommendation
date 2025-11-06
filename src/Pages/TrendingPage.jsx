import { useEffect, useState } from "react";

import { SingleBook } from "../Components/SingleBook";
import { IoMdTrendingUp } from "react-icons/io";


export const TrendingPage = ({ idArray, books, setBooks, start, end }) => {
  const [trendingBooks, setTrendingBooks] = useState([]);
  const [threeBooks, setThreeBooks] = useState([]);

  // console.log(idArray);
  useEffect(() => {
    if (books.length > 0 && idArray.length > 0) {
      const trendingArray = books.filter((book) => idArray.includes(book.id));
      setTrendingBooks(trendingArray);
    }

    // console.log(trendingBooks);
  }, [books, idArray]);
  // console.log(trendingBooks)

  useEffect(() => {
    // console.log(start, end);
    const sliceBooks = (trendingBooks, start, end) => {
      setThreeBooks(trendingBooks.slice(start, end));
    };
    sliceBooks(trendingBooks, start, end);
    // console.log(threeBooks);
  }, [trendingBooks, start, end]);

  return (
    <>
      <div className="trending-section">
        <h2>Trending  <IoMdTrendingUp /></h2>
        <div className="trending-container">
          {threeBooks.map((book) => (
            <SingleBook book={book} key={book.id} />
          ))}
        </div>
      </div>
      
    </>
  );
};
