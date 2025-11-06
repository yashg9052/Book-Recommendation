import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { postSingleApi } from "./postapi";
import bookImg from "../assets/cover.jpg";

export const SingleBookInfo = () => {
  const { id } = useParams();
  const [book, setBook] = useState(null);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const res = await postSingleApi(id);
        setBook(res.data);
      } catch (error) {
        console.error("Error fetching book:", error.message);
      }
    };
    fetchDetails();
  }, [id]);

  if (!book) {
    return <p>Loading book details...</p>;
  }

  return (
    <div className="singlebookdetails">
      <div className="img-section">
        <img src={bookImg} alt={book.title} />
      </div>
      <div className="book-details">
        <h1>
          <u>Title:</u> {book.title}
        </h1>
        <h2>
          <u>Author:</u> {book.author}
        </h2>
        <p>
          <u>ISBN:</u> {book.isbn}
        </p>
        <p>
          <u>Published Date:</u> {book.publishedDate}
        </p>
        <p>
          <u>Publisher:</u> {book.publisher}
        </p>
        <p>
          <u>Genre:</u> {book.genre}
        </p>
        <p>
          <u>Page Count:</u> {book.pageCount}
        </p>
        <p>
          <u>Language:</u> {book.language}
        </p>

        <h3>Description:</h3>
        <p>{book.description}</p>

        <p>
          <small>
            <u>Created At:</u> {book.createdAt}
          </small>
        </p>
        <p>
          <small>
            <u>Updated At:</u> {book.updatedAt}
          </small>
        </p>
      </div>
    </div>
  );
};
