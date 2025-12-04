package com.bettershoe.backend.controller;

import com.bettershoe.backend.dto.MessageResponse;
import com.bettershoe.backend.model.Comment;
import com.bettershoe.backend.model.Shoe;
import com.bettershoe.backend.model.User;
import com.bettershoe.backend.repository.CommentRepository;
import com.bettershoe.backend.repository.ShoeRepository;
import com.bettershoe.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/comments")
public class CommentsController {
    @Autowired
    CommentRepository commentRepository;

    @Autowired
    UserRepository userRepository;

    @Autowired
    ShoeRepository shoeRepository;

    @PostMapping("/store")
    public ResponseEntity<?> store(@RequestBody Map<String, Object> payload) {
        Long userId = Long.valueOf(payload.get("user_id").toString());
        Long shoeId = Long.valueOf(payload.get("shoe_id").toString());
        String text = (String) payload.get("text");

        User user = userRepository.findById(userId).orElseThrow(() -> new RuntimeException("User not found"));
        Shoe shoe = shoeRepository.findById(shoeId).orElseThrow(() -> new RuntimeException("Shoe not found"));

        Comment comment = new Comment();
        comment.setUser(user);
        comment.setShoe(shoe);
        comment.setText(text);

        commentRepository.save(comment);

        return ResponseEntity.ok(new MessageResponse("Comment added successfully!"));
    }
}
