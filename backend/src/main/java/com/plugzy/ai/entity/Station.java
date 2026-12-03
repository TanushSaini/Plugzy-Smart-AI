package com.plugzy.ai.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "stations")
public class Station {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String address;

    @Column(nullable = false)
    private String city;

    private String distance;

    @Column(nullable = false)
    private String speed; // e.g. "150 kW DC Fast", "22 kW AC"

    @Column(nullable = false)
    private String plugTypes; // e.g. "CCS2, Type 2"

    @Column(nullable = false)
    private String price; // e.g. "₹18 / kWh"

    @Column(nullable = false)
    private Integer availablePorts;

    @Column(nullable = false)
    private Integer totalPorts;

    @Column(nullable = false)
    private String status; // "AVAILABLE", "BUSY", "OFFLINE"

    private Double rating = 4.8;

    private String ownerEmail; // Email of the host/owner (or "PLUGZY_NETWORK" for commercial)

    public Station() {}

    public Station(String name, String address, String city, String distance, String speed, 
                   String plugTypes, String price, Integer availablePorts, Integer totalPorts, 
                   String status, Double rating, String ownerEmail) {
        this.name = name;
        this.address = address;
        this.city = city;
        this.distance = distance;
        this.speed = speed;
        this.plugTypes = plugTypes;
        this.price = price;
        this.availablePorts = availablePorts;
        this.totalPorts = totalPorts;
        this.status = status;
        this.rating = rating;
        this.ownerEmail = ownerEmail;
    }

    // Getters and Setters
    public Long getId() { return id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }

    public String getCity() { return city; }
    public void setCity(String city) { this.city = city; }

    public String getDistance() { return distance; }
    public void setDistance(String distance) { this.distance = distance; }

    public String getSpeed() { return speed; }
    public void setSpeed(String speed) { this.speed = speed; }

    public String getPlugTypes() { return plugTypes; }
    public void setPlugTypes(String plugTypes) { this.plugTypes = plugTypes; }

    public String getPrice() { return price; }
    public void setPrice(String price) { this.price = price; }

    public Integer getAvailablePorts() { return availablePorts; }
    public void setAvailablePorts(Integer availablePorts) { this.availablePorts = availablePorts; }

    public Integer getTotalPorts() { return totalPorts; }
    public void setTotalPorts(Integer totalPorts) { this.totalPorts = totalPorts; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public Double getRating() { return rating; }
    public void setRating(Double rating) { this.rating = rating; }

    public String getOwnerEmail() { return ownerEmail; }
    public void setOwnerEmail(String ownerEmail) { this.ownerEmail = ownerEmail; }
}
