package com.bettershoe.backend.dto;

import com.bettershoe.backend.model.SavedShoe;
import com.bettershoe.backend.model.User;
import java.util.List;

public class JwtResponse {
    private String token;
    private String type = "Bearer";
    private Long id;
    private String email;
    private String role;
    private boolean success = true;
    private User user;
    private List<SavedShoe> savedShoes;

    public JwtResponse(String accessToken, Long id, String email, String role, User user, List<SavedShoe> savedShoes) {
        this.token = accessToken;
        this.id = id;
        this.email = email;
        this.role = role;
        this.user = user;
        this.savedShoes = savedShoes;
        this.success = true;
    }

    public String getToken() {
        return token;
    }

    public void setToken(String token) {
        this.token = token;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }

    public boolean isSuccess() {
        return success;
    }

    public void setSuccess(boolean success) {
        this.success = success;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public List<SavedShoe> getSavedShoes() {
        return savedShoes;
    }

    public void setSavedShoes(List<SavedShoe> savedShoes) {
        this.savedShoes = savedShoes;
    }
}
