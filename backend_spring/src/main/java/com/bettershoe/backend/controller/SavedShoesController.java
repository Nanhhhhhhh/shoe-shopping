package com.bettershoe.backend.controller;

import com.bettershoe.backend.dto.MessageResponse;
import com.bettershoe.backend.model.SavedShoe;
import com.bettershoe.backend.model.Shoe;
import com.bettershoe.backend.model.User;
import com.bettershoe.backend.repository.SavedShoeRepository;
import com.bettershoe.backend.repository.ShoeRepository;
import com.bettershoe.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/savedShoes")
public class SavedShoesController {
    @Autowired
    SavedShoeRepository savedShoeRepository;

    @Autowired
    UserRepository userRepository;

    @Autowired
    ShoeRepository shoeRepository;

    @GetMapping("/{id_user}")
    public List<SavedShoe> savedShoesUser(@PathVariable Long id_user) {
        return savedShoeRepository.findByUserId(id_user);
    }

    @PostMapping("/store")
    public ResponseEntity<?> store(@RequestBody Map<String, Long> payload) {
        Long userId = payload.get("user_id");
        Long shoeId = payload.get("shoe_id");

        User user = userRepository.findById(userId).orElseThrow(() -> new RuntimeException("User not found"));
        Shoe shoe = shoeRepository.findById(shoeId).orElseThrow(() -> new RuntimeException("Shoe not found"));

        SavedShoe savedShoe = new SavedShoe();
        savedShoe.setUser(user);
        savedShoe.setShoe(shoe);

        savedShoeRepository.save(savedShoe);

        return ResponseEntity.ok(new MessageResponse("Shoe saved successfully!"));
    }

    @DeleteMapping("/destroy/{shoe_id}/{user_id}")
    @Transactional
    public ResponseEntity<?> destroy(@PathVariable Long shoe_id, @PathVariable Long user_id) {
        savedShoeRepository.deleteByShoeIdAndUserId(shoe_id, user_id);
        return ResponseEntity.ok(new MessageResponse("Shoe removed from saved!"));
    }
}
