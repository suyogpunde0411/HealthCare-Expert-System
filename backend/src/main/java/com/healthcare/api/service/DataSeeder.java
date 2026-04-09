package com.healthcare.api.service;

import com.healthcare.api.entity.Hospital;
import com.healthcare.api.repository.HospitalRepository;
import jakarta.annotation.PostConstruct;
import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Autowired;

import java.util.Arrays;

@Service
public class DataSeeder {

    private final HospitalRepository hospitalRepository;

    @Autowired
    public DataSeeder(HospitalRepository hospitalRepository) {
        this.hospitalRepository = hospitalRepository;
    }

    @PostConstruct
    public void seed() {
        if (hospitalRepository.count() == 0) {
            // Shivajinagar
            Hospital h1 = new Hospital(null, "Sassoon General Hospital", "Shivajinagar", "General", true, 18.5284, 73.8742);
            Hospital h2 = new Hospital(null, "Sanjeevan Hospital", "Shivajinagar", "Multi-Specialty", true, 18.5213, 73.8433);
            Hospital h3 = new Hospital(null, "Hardikar Hospital", "Shivajinagar", "Orthopedics", false, 18.5290, 73.8569);
            Hospital h13 = new Hospital(null, "Joshi Hospital", "Shivajinagar", "General", false, 18.5230, 73.8450);
            Hospital h14 = new Hospital(null, "Ratna Memorial Hospital", "Shivajinagar", "Multi-Specialty", true, 18.5305, 73.8340);

            // Camp
            Hospital h4 = new Hospital(null, "Ruby Hall Clinic", "Camp", "Multi-Specialty", true, 18.5273, 73.8821);
            Hospital h5 = new Hospital(null, "Inamdar Multispecialty", "Camp", "General", true, 18.5080, 73.8966);
            Hospital h15 = new Hospital(null, "KEM Hospital", "Camp", "Multi-Specialty", true, 18.5214, 73.8710);
            Hospital h16 = new Hospital(null, "Poona Hospital", "Camp", "Emergency", true, 18.5135, 73.8385);
            
            // Aundh
            Hospital h6 = new Hospital(null, "Aditya Birla Memorial", "Aundh", "General", true, 18.5630, 73.8050);
            Hospital h7 = new Hospital(null, "Medipoint Hospital", "Aundh", "General", false, 18.5583, 73.8052);
            Hospital h17 = new Hospital(null, "Shashwat Hospital", "Aundh", "Orthopedics", true, 18.5534, 73.8020);
            Hospital h18 = new Hospital(null, "Vitalife Clinic Aundh", "Aundh", "Cardiology", false, 18.5670, 73.8090);

            // Kothrud
            Hospital h8 = new Hospital(null, "Deenanath Mangeshkar", "Kothrud", "Multi-Specialty", true, 18.5009, 73.8344);
            Hospital h9 = new Hospital(null, "Sahyadri Super Speciality", "Kothrud", "Multi-Specialty", true, 18.5126, 73.8080);
            Hospital h10 = new Hospital(null, "Krishna Hospital", "Kothrud", "General", false, 18.5060, 73.8200);
            Hospital h19 = new Hospital(null, "Sutar Hospital", "Kothrud", "General", false, 18.5020, 73.8185);
            Hospital h20 = new Hospital(null, "Jog Hospital", "Kothrud", "Pediatrics", true, 18.5150, 73.8150);

            // Baner
            Hospital h11 = new Hospital(null, "Jupiter Hospital", "Baner", "Multi-Specialty", true, 18.5590, 73.7868);
            Hospital h12 = new Hospital(null, "Manipal Hospital", "Baner", "General", true, 18.5615, 73.7745);
            Hospital h21 = new Hospital(null, "Sanjeevani Hospital", "Baner", "General", false, 18.5560, 73.7800);
            Hospital h22 = new Hospital(null, "Benecare Hospital", "Baner", "Multi-Specialty", true, 18.5635, 73.7850);
            
            hospitalRepository.saveAll(Arrays.asList(
                h1, h2, h3, h13, h14, 
                h4, h5, h15, h16, 
                h6, h7, h17, h18, 
                h8, h9, h10, h19, h20, 
                h11, h12, h21, h22
            ));
            System.out.println("Seeded database with completely expanded 22-Hospital Neon Postgres dataset!");
        }
    }
}
