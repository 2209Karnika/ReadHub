USE reactlibrarydatabase;
CREATE TABLE IF NOT EXISTS wishlist (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  user_email VARCHAR(255) NOT NULL,
  book_id BIGINT NOT NULL,
  UNIQUE (user_email, book_id)
);
