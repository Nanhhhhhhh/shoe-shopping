package com.bettershoe.backend.controller;

import com.bettershoe.backend.model.Shoe;
import com.bettershoe.backend.repository.CommentRepository;
import com.bettershoe.backend.repository.ShoeRepository;
import com.bettershoe.backend.security.AuthEntryPointJwt;
import com.bettershoe.backend.security.JwtUtils;
import com.bettershoe.backend.service.UserDetailsServiceImpl;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;

import java.util.Arrays;
import java.util.List;

import static org.mockito.BDDMockito.given;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(ShoesController.class)
public class ShoesControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private ShoeRepository shoeRepository;

    @MockBean
    private CommentRepository commentRepository;

    @MockBean
    private UserDetailsServiceImpl userDetailsService;

    @MockBean
    private AuthEntryPointJwt authEntryPointJwt;

    @MockBean
    private JwtUtils jwtUtils;

    @Test
    @WithMockUser
    public void shouldReturnAllShoes() throws Exception {
        Shoe shoe1 = new Shoe();
        shoe1.setTitle("Nike Air");
        Shoe shoe2 = new Shoe();
        shoe2.setTitle("Adidas Boost");

        List<Shoe> shoes = Arrays.asList(shoe1, shoe2);

        given(shoeRepository.findAll()).willReturn(shoes);

        mockMvc.perform(get("/api/shoes"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].title").value("Nike Air"))
                .andExpect(jsonPath("$[1].title").value("Adidas Boost"));
    }
}
