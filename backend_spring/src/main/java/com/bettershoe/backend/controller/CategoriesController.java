package com.bettershoe.backend.controller;

import com.bettershoe.backend.model.Category;
import com.bettershoe.backend.model.Shoe;
import com.bettershoe.backend.repository.CategoryRepository;
import com.bettershoe.backend.repository.ShoeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/categories")
public class CategoriesController {
    @Autowired
    CategoryRepository categoryRepository;

    @Autowired
    ShoeRepository shoeRepository;

    @GetMapping("")
    public List<Category> index() {
        return categoryRepository.findAll();
    }

    @GetMapping("/{title}")
    public List<Shoe> categoryShoes(@PathVariable String title) {
        Optional<Category> category = categoryRepository.findByTitle(title);
        if (category.isPresent()) {
            return shoeRepository.findByCategoryId(category.get().getId());
        }
        return List.of();
    }
}
