package com.healthcare.api.controller;

import com.healthcare.api.service.DiseasePredictionService;
import com.healthcare.api.service.HospitalFinderService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.beans.factory.annotation.Autowired;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class DiagnosisController {

    private final DiseasePredictionService diseaseService;
    private final HospitalFinderService hospitalService;

    @Autowired
    public DiagnosisController(DiseasePredictionService diseaseService, HospitalFinderService hospitalService) {
        this.diseaseService = diseaseService;
        this.hospitalService = hospitalService;
    }

    @PostMapping("/diagnose")
    public ResponseEntity<?> diagnose(@RequestBody DiagnosisRequest request) {
        try {
            Map<String, Object> predictionMap = diseaseService.predict(request.getSymptoms());
            List<Map<String, Object>> nearestHospitals = hospitalService.findNearest(request.getLocation());
            
            predictionMap.put("nearestHospitals", nearestHospitals);
            
            return ResponseEntity.ok(predictionMap);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body(Map.of("error", e.getMessage()));
        }
    }
    
    public static class DiagnosisRequest {
        private List<String> symptoms;
        private String location;
        private String severity;

        public List<String> getSymptoms() {
            return symptoms;
        }

        public void setSymptoms(List<String> symptoms) {
            this.symptoms = symptoms;
        }

        public String getLocation() {
            return location;
        }

        public void setLocation(String location) {
            this.location = location;
        }

        public String getSeverity() {
            return severity;
        }

        public void setSeverity(String severity) {
            this.severity = severity;
        }
    }
}
