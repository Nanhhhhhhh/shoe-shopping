package com.bettershoe.backend.controller;

import com.bettershoe.backend.model.Brand;
import com.bettershoe.backend.model.Shoe;
import com.bettershoe.backend.repository.BrandRepository;
import com.bettershoe.backend.repository.ShoeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/brands")
public class BrandsController {
    @Autowired
    BrandRepository brandRepository;

    @Autowired
    ShoeRepository shoeRepository;

    @GetMapping("")
    public List<Brand> index() {
        return brandRepository.findAll();
    }

    @GetMapping("/{title}")
    public List<Shoe> brandShoes(@PathVariable String title) {
        Optional<Brand> brand = brandRepository.findByTitle(title);
        if (brand.isPresent()) {
            return shoeRepository.findByBrandId(brand.get().getId());
        }
        return List.of();
    }
}
