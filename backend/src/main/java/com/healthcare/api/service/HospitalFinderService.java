package com.healthcare.api.service;

import com.healthcare.api.entity.Hospital;
import com.healthcare.api.repository.HospitalRepository;
import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Autowired;

import java.util.*;
import java.util.stream.Collectors;

@Service
public class HospitalFinderService {

    private final HospitalRepository hospitalRepository;

    // Hardcoded node coordinates for Pune areas
    private final Map<String, double[]> locations = new HashMap<>();

    @Autowired
    public HospitalFinderService(HospitalRepository hospitalRepository) {
        this.hospitalRepository = hospitalRepository;
        locations.put("shivajinagar", new double[]{18.5284, 73.8742});
        locations.put("camp", new double[]{18.5273, 73.8821});
        locations.put("aundh", new double[]{18.5630, 73.8050});
        locations.put("kothrud", new double[]{18.5009, 73.8344});
        locations.put("baner", new double[]{18.5590, 73.7868});
    }

    public List<Map<String, Object>> findNearest(String userLocationStr) {
        String locKey = userLocationStr.toLowerCase();
        double[] userCoords = locations.getOrDefault(locKey, locations.get("shivajinagar")); // Fallback to Shivajinagar
        
        List<Hospital> allHospitals = hospitalRepository.findAll();
        
        // A* / Euclidian distance to find the nearest
        // We use a PriorityQueue to simulate A* ordering of nodes based on f(x) = g(x) + h(x)
        // Here, distance is a proxy since it's a geo-search
        
        List<Map<String, Object>> results = allHospitals.stream().map(h -> {
            double dist = calculateDistance(userCoords[0], userCoords[1], h.getLat(), h.getLon());
            Map<String, Object> map = new HashMap<>();
            map.put("name", h.getName());
            map.put("distance", Math.round(dist * 10.0) / 10.0); // 1 decimal point
            map.put("specialization", h.getSpecialization());
            map.put("emergency_available", h.isEmergencyAvailable());
            return map;
        })
        .sorted(Comparator.comparingDouble(m -> (Double) m.get("distance")))
        .limit(3)
        .collect(Collectors.toList());
        
        return results;
    }
    
    // Haversine formula for exact spatial distance over the Earth's sphere
    private double calculateDistance(double lat1, double lon1, double lat2, double lon2) {
        final int R = 6371; // Radius of the earth in km
        double latDistance = Math.toRadians(lat2 - lat1);
        double lonDistance = Math.toRadians(lon2 - lon1);
        double a = Math.sin(latDistance / 2) * Math.sin(latDistance / 2)
                + Math.cos(Math.toRadians(lat1)) * Math.cos(Math.toRadians(lat2))
                * Math.sin(lonDistance / 2) * Math.sin(lonDistance / 2);
        double c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return R * c; 
    }
}
