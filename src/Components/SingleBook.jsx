import { NavLink } from "react-router-dom";
import bookImg from "../assets/cover.jpg";

export const SingleBook = ({ book }) => {
  return (
    <>
      <div className="book-card">
        {/* <h3>{book.id}</h3> */}

        <NavLink to={`/books/${book.id}`}>
          <img src={bookImg} alt="" />

        </NavLink>
          <h5>{book.title}</h5>
      </div>
    </>
  );
};
