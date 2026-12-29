package com.luv2code.spring_boot_library.entity;
import jakarta.persistence.*;
@Entity
@Table(name = "wishlist")
public class Wishlist {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(name = "user_email") private String userEmail;
    @Column(name = "book_id") private Long bookId;
    public Wishlist() {}
    public Wishlist(String userEmail, Long bookId) { this.userEmail = userEmail; this.bookId = bookId; }
    public Long getBookId() { return bookId; }
}
