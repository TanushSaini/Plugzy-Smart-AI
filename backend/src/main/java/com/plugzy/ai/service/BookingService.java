package com.plugzy.ai.service;

import com.plugzy.ai.entity.Booking;
import com.plugzy.ai.entity.Station;
import com.plugzy.ai.repository.BookingRepository;
import com.plugzy.ai.repository.StationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class BookingService {

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private StationRepository stationRepository;

    public Booking createBooking(Booking booking) {
        // Decrease available ports if station exists
        Optional<Station> stationOpt = stationRepository.findById(booking.getStationId());
        if (stationOpt.isPresent()) {
            Station station = stationOpt.get();
            if (booking.getStationName() == null) {
                booking.setStationName(station.getName());
            }
            if (booking.getPrice() == null) {
                booking.setPrice(station.getPrice());
            }
            if (station.getAvailablePorts() > 0) {
                station.setAvailablePorts(station.getAvailablePorts() - 1);
                stationRepository.save(station);
            }
        }
        return bookingRepository.save(booking);
    }

    public List<Booking> getBookingsByUser(String userEmail) {
        return bookingRepository.findByUserEmail(userEmail);
    }
}
