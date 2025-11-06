import {  useEffect, useState } from "react";
// import { postapi } from "../postapi";

// import { TrendingPage } from "../Pages/TrendingPage";
import { FaArrowRight } from "react-icons/fa";
import { FaArrowLeft } from "react-icons/fa";
import { All } from "./Pages/All";

import { postapi } from "./Components/postapi";
import { TrendingPage } from "./Pages/TrendingPage";
export const Mainpage = () => {
  const [idArray, setidArray] = useState([]);
  const tempArray = [];
  
  useEffect(() => {
    const settemparr = () => {
      const tempArr = [];
      for (let i = 0; i <= 9; i++) {
        const randomNum = Math.floor(Math.random() * 50) + 1;
        tempArr.push(randomNum);
      }
      if (tempArr.length < 10) {
        settemparr();
      }
      return tempArr;
    };

    setidArray(settemparr());
  }, []);
  // console.log(idArray);

  const [books, setBooks] = useState([]);
  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await postapi();
        setBooks(res.data);
      } catch (error) {
        console.error("Error fetching books:", error);
      }
    };

    fetchBooks();
  }, []);

  const [start, setstart] = useState(0);
  const [end, setend] = useState(3);

  const setPrevious = () => {
    if (start > 0) {
      setstart((prev) => prev - 1);
      setend((prev) => prev - 1);
    }
  };

  const setNext = () => {
    if (end < 9) {
      setstart((prev) => prev + 1);
      setend((prev) => prev + 1);
    }
  };

  //   console.log(books);
  return (
    <>
      <section className="trending-box">
        <div className="trending">
          <button className="previous" onClick={() => setPrevious(start, end)}>
            <FaArrowLeft />
          </button>
          <div className="container">
            <TrendingPage
              idArray={idArray}
              books={books}
              setBooks={setBooks}
              start={start}
              end={end}
            />
          </div>
          <button className="next" onClick={() => setNext(start, end)}>
            <FaArrowRight />
          </button>
        </div>
      </section>
      <div className="all-container">
        <All/>
      </div>
    </>
  );
};
