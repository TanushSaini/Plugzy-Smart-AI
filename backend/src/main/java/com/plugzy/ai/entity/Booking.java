package com.plugzy.ai.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "bookings")
public class Booking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private Long stationId;

    private String stationName;

    @Column(nullable = false)
    private String userEmail;

    @Column(nullable = false)
    private String status; // "CONFIRMED", "CANCELLED", "COMPLETED"

    private String price;

    @Column(nullable = false, updatable = false)
    private LocalDateTime bookingTime;

    @PrePersist
    protected void onCreate() {
        this.bookingTime = LocalDateTime.now();
        if (this.status == null) {
            this.status = "CONFIRMED";
        }
    }

    public Booking() {}

    public Booking(Long stationId, String stationName, String userEmail, String price) {
        this.stationId = stationId;
        this.stationName = stationName;
        this.userEmail = userEmail;
        this.price = price;
    }

    // Getters & Setters
    public Long getId() { return id; }
    public Long getStationId() { return stationId; }
    public void setStationId(Long stationId) { this.stationId = stationId; }

    public String getStationName() { return stationName; }
    public void setStationName(String stationName) { this.stationName = stationName; }

    public String getUserEmail() { return userEmail; }
    public void setUserEmail(String userEmail) { this.userEmail = userEmail; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getPrice() { return price; }
    public void setPrice(String price) { this.price = price; }

    public LocalDateTime getBookingTime() { return bookingTime; }
}
