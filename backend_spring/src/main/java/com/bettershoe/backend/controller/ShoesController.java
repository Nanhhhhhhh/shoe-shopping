package com.bettershoe.backend.controller;

import com.bettershoe.backend.model.Comment;
import com.bettershoe.backend.model.Shoe;
import com.bettershoe.backend.repository.CommentRepository;
import com.bettershoe.backend.repository.ShoeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api")
public class ShoesController {
    @Autowired
    ShoeRepository shoeRepository;

    @Autowired
    CommentRepository commentRepository;

    @GetMapping("/shoes")
    public List<Shoe> index() {
        return shoeRepository.findAll();
    }

    @GetMapping("/genders/{title}")
    public List<Shoe> genderShoes(@PathVariable String title) {
        return shoeRepository.findByGender(title);
    }

    @GetMapping("/shoes/search/{text}")
    public List<Shoe> search(@PathVariable String text) {
        return shoeRepository.findByTitleContaining(text);
    }

    @GetMapping("/shoes/show/{id}")
    public ResponseEntity<Shoe> show(@PathVariable Long id) {
        Optional<Shoe> shoe = shoeRepository.findById(id);
        return shoe.map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.notFound().build());
    }

    @GetMapping("/comments/{shoe_id}")
    public List<Comment> comments(@PathVariable Long shoe_id) {
        return commentRepository.findByShoeId(shoe_id);
    }

    @PostMapping("/shoes/store")
    public ResponseEntity<?> store(@RequestBody Shoe shoe) {
        shoeRepository.save(shoe);
        List<Shoe> shoes = shoeRepository.findAll();
        return ResponseEntity.ok(java.util.Map.of("success", true, "shoes", shoes));
    }

    @DeleteMapping("/shoes/destroy/{shoe}")
    public ResponseEntity<?> destroy(@PathVariable Long shoe) {
        shoeRepository.deleteById(shoe);
        return ResponseEntity.ok().build();
    }
}
