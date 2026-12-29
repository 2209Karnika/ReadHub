import { useState } from "react";
import { useAuth } from "../../auth/AuthContext";
import { extraService } from "../../services/extraService";

export const WishlistButton = ({ bookId }: { bookId?: number }) => {
  const { isAuthenticated } = useAuth();
  const [message, setMessage] = useState("Add to Wishlist");
  if (!isAuthenticated || !bookId) return null;

  const save = () =>
    extraService.add(bookId)
      .then(() => setMessage("Saved to Wishlist"))
      .catch(() => setMessage("Failed, try again"));

  return <button className="btn btn-outline-dark mb-3" onClick={save}>{message}</button>;
};
