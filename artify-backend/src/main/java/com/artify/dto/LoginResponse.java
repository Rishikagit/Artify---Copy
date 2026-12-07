package com.artify.dto;

import com.artify.enums.Role;

public class LoginResponse {

    private Long userId;
    private String name;
    private String username;
    private String email;
    private Role role;

    public LoginResponse(Long userId, String name,
            String username, String email, Role role) {

        this.userId = userId;
        this.name = name;
        this.username = username;
        this.email = email;
        this.role = role;
    }

    public Long getUserId() {
        return userId;
    }

    public String getName() {
        return name;
    }

    public String getUsername() {
        return username;
    }

    public String getEmail() {
        return email;
    }

    public Role getRole() {
        return role;
    }
}