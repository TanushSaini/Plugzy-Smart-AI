package com.plugzy.ai.controller;

import com.plugzy.ai.entity.Booking;
import com.plugzy.ai.service.BookingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bookings")
@CrossOrigin(origins = "http://localhost:3000")
public class BookingController {

    @Autowired
    private BookingService bookingService;

    @PostMapping
    public ResponseEntity<Booking> createBooking(@RequestBody Booking booking) {
        Booking created = bookingService.createBooking(booking);
        return ResponseEntity.ok(created);
    }

    @GetMapping("/user/{email}")
    public List<Booking> getBookingsByUser(@PathVariable String email) {
        return bookingService.getBookingsByUser(email);
    }
}
