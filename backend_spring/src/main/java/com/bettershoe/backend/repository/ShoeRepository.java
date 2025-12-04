package com.bettershoe.backend.repository;

import com.bettershoe.backend.model.Shoe;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ShoeRepository extends JpaRepository<Shoe, Long> {
    List<Shoe> findByGender(String gender);

    List<Shoe> findByCategoryId(Long categoryId);

    List<Shoe> findByBrandId(Long brandId);

    List<Shoe> findByTitleContaining(String title);
}
