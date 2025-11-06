import bookImg from "../assets/cover.jpg";
import { NavLink } from "react-router-dom";

export const NormalSingleBook=({book})=>{
    return<>
    <div  className="book-card-normal">
            {/* <h3>{book.id}</h3> */}
            <img src={bookImg} alt=""  />
            <h5>{book.title}</h5>
            <p>{book.author}</p>
            <NavLink to={`/books/${book.id}`}>
            <button>Explore</button>
          </NavLink>
          </div>
    </>
}