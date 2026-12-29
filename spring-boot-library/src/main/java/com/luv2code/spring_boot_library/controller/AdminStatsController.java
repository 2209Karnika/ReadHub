package com.luv2code.spring_boot_library.controller;
import com.luv2code.spring_boot_library.repository.*;
import org.springframework.web.bind.annotation.*;
import java.util.*;
import java.util.function.Function;
import java.util.stream.*;
@RestController
@RequestMapping("/api/admin/stats")
public class AdminStatsController {
    private final CheckoutRepository checkouts;
    private final HistoryRepository history;
    private final BookRepository books;
    public AdminStatsController(CheckoutRepository c, HistoryRepository h, BookRepository b) { checkouts = c; history = h; books = b; }
    public record Popular(String title, long count) {}
    public record Stats(long activeLoans, long totalIssued, List<Popular> popular) {}
    @GetMapping
    public Stats stats() {
        var active = checkouts.findAll();
        var returned = history.findAll();
        var counts = Stream.concat(active.stream().map(c -> c.getBookId()), returned.stream().map(h -> h.getBookId()))
                .collect(Collectors.groupingBy(Function.identity(), Collectors.counting()));
        var popular = counts.entrySet().stream()
                .sorted(Map.Entry.<Long, Long>comparingByValue().reversed()).limit(5)
                .map(e -> new Popular(books.findById(e.getKey()).map(b -> b.getTitle()).orElse("Removed book"), e.getValue()))
                .toList();
        return new Stats(active.size(), active.size() + returned.size(), popular);
    }
}
