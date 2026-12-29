import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { BookModel } from "../../models/BookModel";
import { extraService } from "../../services/extraService";

export const WishlistPage = () => {
  const [books, setBooks] = useState<BookModel[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    extraService.wishlist().then(setBooks).catch(() => setError("Could not load wishlist"));
  }, []);

  const remove = (id: number) =>
    extraService.remove(id)
      .then(() => setBooks((old) => old.filter((b) => b.id !== id)))
      .catch(() => setError("Could not remove book"));

  return (
    <div className="container mt-4">
      <h3>My Wishlist</h3>
      {error && <p className="text-danger">{error}</p>}
      {books.length === 0 && <p>No saved books yet.</p>}
      <ul className="list-group">
        {books.map((book) => (
          <li key={book.id} className="list-group-item d-flex justify-content-between">
            <Link to={`/checkout/${book.id}`}>{book.title}</Link>
            <button className="btn btn-sm btn-outline-danger" onClick={() => remove(book.id)}>Remove</button>
          </li>
        ))}
      </ul>
    </div>
  );
};
