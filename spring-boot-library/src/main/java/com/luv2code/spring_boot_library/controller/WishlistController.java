package com.luv2code.spring_boot_library.controller;
import com.luv2code.spring_boot_library.entity.*;
import com.luv2code.spring_boot_library.repository.*;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;
@RestController
@RequestMapping("/api/wishlist")
public class WishlistController {
    private final WishlistRepository wishlist;
    private final BookRepository books;
    public WishlistController(WishlistRepository wishlist, BookRepository books) { this.wishlist = wishlist; this.books = books; }
    @GetMapping
    public List<Book> list(@AuthenticationPrincipal Jwt jwt) {
        return books.findAllById(wishlist.findByUserEmail(jwt.getClaimAsString("email")).stream().map(Wishlist::getBookId).toList());
    }
    @PutMapping("/{bookId}")
    public void add(@PathVariable Long bookId, @AuthenticationPrincipal Jwt jwt) {
        String email = jwt.getClaimAsString("email");
        if (!books.existsById(bookId)) throw new ResponseStatusException(HttpStatus.NOT_FOUND);
        if (wishlist.findByUserEmailAndBookId(email, bookId) == null) wishlist.save(new Wishlist(email, bookId));
    }
    @DeleteMapping("/{bookId}")
    public void remove(@PathVariable Long bookId, @AuthenticationPrincipal Jwt jwt) {
        Wishlist item = wishlist.findByUserEmailAndBookId(jwt.getClaimAsString("email"), bookId);
        if (item != null) wishlist.delete(item);
    }
}
