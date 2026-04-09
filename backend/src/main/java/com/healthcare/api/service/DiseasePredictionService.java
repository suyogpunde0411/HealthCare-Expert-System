package com.healthcare.api.service;

import org.springframework.stereotype.Service;
import java.util.*;

@Service
public class DiseasePredictionService {

    public static class PredictionResult {
        public String name;
        public double confidence;
        public String severity;

        public PredictionResult(String name, double confidence, String severity) {
            this.name = name;
            this.confidence = confidence;
            this.severity = severity;
        }
    }

    // Symptom -> Condition -> Disease Graph structure with Weights (Probabilities)
    private final Map<String, Map<String, Double>> graph = new HashMap<>();
    private final Map<String, List<String>> treatments = new HashMap<>();

    public DiseasePredictionService() {
        // Symptoms -> Conditions (with probabilistic weights)
        graph.put("fever", Map.of("infection", 0.8, "inflammation", 0.4));
        graph.put("cough", Map.of("respiratory_issue", 0.9, "infection", 0.5));
        graph.put("headache", Map.of("inflammation", 0.7, "neurological", 0.6));
        graph.put("fatigue", Map.of("systemic", 0.8, "infection", 0.6));
        graph.put("nausea", Map.of("systemic", 0.7, "infection", 0.3));
        graph.put("dizziness", Map.of("neurological", 0.5, "systemic", 0.4));
        graph.put("sore throat", Map.of("infection", 0.9, "respiratory_issue", 0.4));
        
        // Conditions -> Diseases
        graph.put("infection", Map.of("viral infection", 0.85, "cold", 0.6));
        graph.put("respiratory_issue", Map.of("cold", 0.75, "asthma", 0.65));
        graph.put("inflammation", Map.of("migraine", 0.5, "flu", 0.7));
        graph.put("neurological", Map.of("migraine", 0.9));
        graph.put("systemic", Map.of("flu", 0.85, "anemia", 0.6));
        
        // Treatments
        treatments.put("cold", Arrays.asList("Rest", "Warm fluids", "Cough syrup"));
        treatments.put("viral infection", Arrays.asList("Rest", "Paracetamol", "Hydration"));
        treatments.put("migraine", Arrays.asList("Painkillers", "Dark room", "Sleep"));
        treatments.put("flu", Arrays.asList("Antiviral drugs", "Rest", "Fluids"));
        treatments.put("asthma", Arrays.asList("Inhaler", "Avoid triggers"));
        treatments.put("anemia", Arrays.asList("Iron supplements", "Diet changes"));
    }

    private static class GraphNode {
        String name;
        double accumulatedProbability;
        GraphNode(String name, double p) { this.name = name; this.accumulatedProbability = p; }
    }

    public Map<String, Object> predict(List<String> symptoms) {
        // BFS to find diseases using weighted edges
        Queue<GraphNode> queue = new LinkedList<>();
        for (String s : symptoms) {
            queue.add(new GraphNode(s.toLowerCase(), 1.0)); // Initial symptom confidence is 1.0
        }
        
        Map<String, Double> diseaseScores = new HashMap<>();

        while (!queue.isEmpty()) {
            GraphNode current = queue.poll();
            Map<String, Double> neighbors = graph.getOrDefault(current.name, Collections.emptyMap());
            
            for (Map.Entry<String, Double> edge : neighbors.entrySet()) {
                String neighbor = edge.getKey();
                double edgeWeight = edge.getValue();
                
                double inheritedProbability = current.accumulatedProbability * edgeWeight;
                
                // If it's a leaf node (disease), sum up its accumulated probability
                if (treatments.containsKey(neighbor)) {
                    diseaseScores.put(neighbor, diseaseScores.getOrDefault(neighbor, 0.0) + inheritedProbability);
                } else {
                    // Continue BFS deeper
                    queue.add(new GraphNode(neighbor, inheritedProbability));
                }
            }
        }
        
        List<PredictionResult> diseases = new ArrayList<>();
        Set<String> recommendedTreatments = new HashSet<>();
        
        // Normalize scores to percentages
        double maxScore = diseaseScores.values().stream().mapToDouble(Double::doubleValue).max().orElse(1.0);
        
        for (Map.Entry<String, Double> entry : diseaseScores.entrySet()) {
            String disease = entry.getKey();
            double rawScore = entry.getValue();
            
            // Normalize relative to the strongest matched condition, scaled slightly
            double confidence = (rawScore / maxScore) * 0.95; 
            
            // Boost if multiple paths merged into this disease
            if (rawScore > maxScore) confidence = 0.98;
            if (confidence > 0.99) confidence = 0.99;
            if (confidence < 0.2) continue; // Too low to show
            
            String severity = confidence > 0.75 ? "High" : (confidence > 0.5 ? "Medium" : "Low");
            diseases.add(new PredictionResult(disease, confidence, severity));
            
            recommendedTreatments.addAll(treatments.get(disease));
        }
        
        // Sort by confidence DESC
        diseases.sort((a, b) -> Double.compare(b.confidence, a.confidence));
        
        if (diseases.isEmpty()) {
            diseases.add(new PredictionResult("Unknown Condition", 0.15, "Low"));
            recommendedTreatments.add("General checkup recommended");
        }

        Map<String, Object> result = new HashMap<>();
        result.put("diseases", diseases.size() > 3 ? diseases.subList(0, 3) : diseases);
        result.put("treatments", new ArrayList<>(recommendedTreatments));
        return result;
    }
}
