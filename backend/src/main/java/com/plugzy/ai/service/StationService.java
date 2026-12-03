package com.plugzy.ai.service;

import com.plugzy.ai.entity.Station;
import com.plugzy.ai.repository.StationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class StationService {

    @Autowired
    private StationRepository stationRepository;

    public List<Station> getAllStations() {
        return stationRepository.findAll();
    }

    public Optional<Station> getStationById(Long id) {
        return stationRepository.findById(id);
    }

    public List<Station> getStationsByCity(String city) {
        return stationRepository.findByCityIgnoreCase(city);
    }

    public Station createStation(Station station) {
        if (station.getAvailablePorts() == null) {
            station.setAvailablePorts(station.getTotalPorts());
        }
        if (station.getStatus() == null) {
            station.setStatus("AVAILABLE");
        }
        return stationRepository.save(station);
    }
}
