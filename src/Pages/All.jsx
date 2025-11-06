import { useEffect, useState } from "react";
import { postapi } from "../Components/postapi";
import { NormalSingleBook } from "../Components/NormalSingleBook";
import { IoMdSearch } from "react-icons/io";
import { CiFilter } from "react-icons/ci";

export const All = () => {
  const [books, setBooks] = useState([]);
  const [copyBooks, setcopybooks] = useState([]);
  const [filterValue, setFilterValue] = useState("All");
  const [searchValue, setSearch] = useState();
  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await postapi();
        setBooks(res.data);
      } catch (error) {
        console.error("Error fetching books:", error.message);
      }
    };

    fetchBooks();
  }, []);

  const handlechange = (e) => {
    e.preventDefault();
    setFilterValue(e.target.value);
  };
  useEffect(() => {
  let filtered = books;

  // Category filter
  if (filterValue === "Horror") {
    filtered = books.filter((elem) => elem.id <= 5);
  } else if (filterValue === "Romantic") {
    filtered = books.filter((elem) => elem.id > 10 && elem.id <= 20);
  } else if (filterValue === "Comedy") {
    filtered = books.filter((elem) => elem.id > 20 && elem.id <= 40);
  }

  // Search filter
  if (searchValue && searchValue.trim() !== "") {
    filtered = filtered.filter(
      (elem) =>
        elem.title?.toLowerCase().includes(searchValue.toLowerCase())
    );
  }

  setcopybooks(filtered);
}, [filterValue, books, searchValue]);

  const handleSearch = (e) => {
    e.preventDefault();
    setSearch(e.target.value);
  };

  //   console.log(books);
  return (
    <>
      <section className="filter-section">
        <input
          type="text"
          placeholder="🔍 Search"
          className="search-container"
          value={searchValue}
          onChange={handleSearch}
        />
        <h1>Showing : {filterValue}</h1>
        <div className="options">
          <label htmlFor="filter">
            <CiFilter />
          </label>
          <select
            name="filter"
            id="filter"
            value={filterValue}
            onChange={handlechange}
          >
            <option value="All">All </option>
            <option value="Horror">Horror</option>
            <option value="Romantic">Romantic</option>
            <option value="Comedy">Comedy</option>
          </select>
        </div>
      </section>

      <section className="all-section">
        {copyBooks.map((book) => {
          return <NormalSingleBook key={book.id} book={book} />;
        })}
      </section>
    </>
  );
};
