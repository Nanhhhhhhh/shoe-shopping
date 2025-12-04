package com.bettershoe.backend.repository;

import com.bettershoe.backend.model.SavedShoe;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface SavedShoeRepository extends JpaRepository<SavedShoe, Long> {
    List<SavedShoe> findByUserId(Long userId);

    void deleteByShoeIdAndUserId(Long shoeId, Long userId);
}
