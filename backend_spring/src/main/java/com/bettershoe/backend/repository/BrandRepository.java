package com.bettershoe.backend.repository;

import com.bettershoe.backend.model.Brand;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface BrandRepository extends JpaRepository<Brand, Long> {
    Optional<Brand> findByTitle(String title);
}
