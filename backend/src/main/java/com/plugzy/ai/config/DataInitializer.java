package com.plugzy.ai.config;

import com.plugzy.ai.entity.Station;
import com.plugzy.ai.entity.User;
import com.plugzy.ai.repository.StationRepository;
import com.plugzy.ai.repository.UserRepository;
import com.plugzy.ai.service.UserService;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.Arrays;

@Component
public class DataInitializer implements CommandLineRunner {

    private final StationRepository stationRepository;
    private final UserRepository userRepository;
    private final UserService userService;

    public DataInitializer(StationRepository stationRepository, UserRepository userRepository, UserService userService) {
        this.stationRepository = stationRepository;
        this.userRepository = userRepository;
        this.userService = userService;
    }

    @Override
    public void run(String... args) {
        if (userRepository.count() == 0) {
            User demoDriver = new User("Tanush Saini", "driver@plugzy.io", "password123", "DRIVER");
            User demoAdmin = new User("Plugzy Admin", "admin@plugzy.io", "password123", "ADMIN");
            User demoHost = new User("Charger Host", "host@plugzy.io", "password123", "STATION_OWNER");

            userService.createUser(demoDriver);
            userService.createUser(demoAdmin);
            userService.createUser(demoHost);
            System.out.println(">>> Initialized default demo users with BCrypt encoded passwords.");
        }

        if (stationRepository.count() == 0) {
            Station st1 = new Station(
                "Plugzy SuperHub #1 — Tech Park",
                "Outer Ring Road, Sector 4, Tech Hub",
                "Bangalore",
                "1.2 km",
                "150 kW DC Fast",
                "CCS2, Type 2",
                "₹18 / kWh",
                4,
                6,
                "AVAILABLE",
                4.9,
                "admin@plugzy.io"
            );

            Station st2 = new Station(
                "GreenGrid P2P Home Charger",
                "Greenwood Residency, Villa 42",
                "Bangalore",
                "2.8 km",
                "22 kW AC Ultra",
                "Type 2",
                "₹14 / kWh",
                1,
                1,
                "AVAILABLE",
                4.8,
                "host@plugzy.io"
            );

            Station st3 = new Station(
                "CyberCity EV Charging Hub",
                "Cyber City Metro Station Level B2",
                "Gurgaon",
                "4.5 km",
                "120 kW DC Fast",
                "CCS2, CHAdeMO",
                "₹20 / kWh",
                2,
                8,
                "AVAILABLE",
                4.7,
                "admin@plugzy.io"
            );

            Station st4 = new Station(
                "Jio Express EV Charging Station",
                "High Street Highway Exit 12",
                "Mumbai",
                "6.1 km",
                "180 kW Ultra DC",
                "CCS2, Type 2",
                "₹19 / kWh",
                5,
                6,
                "AVAILABLE",
                5.0,
                "network@plugzy.io"
            );

            stationRepository.saveAll(Arrays.asList(st1, st2, st3, st4));
            System.out.println(">>> Initialized 4 default charging stations into database.");
        }
    }
}
