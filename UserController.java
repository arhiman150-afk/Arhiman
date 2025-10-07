// Place this in src/main/java/com/wanderguide/controller/UserController.java (Spring Boot example)

package com.wanderguide.controller;

import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/user")
public class UserController {

    private Map<String, String> userStore = new HashMap<>();

    @PostMapping("/signup")
    public Map<String, Object> signup(@RequestBody Map<String, String> payload) {
        String username = payload.get("username");
        String password = payload.get("password");
        if (userStore.containsKey(username)) {
            return Map.of("success", false, "message", "Username exists");
        }
        userStore.put(username, password);
        return Map.of("success", true, "username", username);
    }

    @PostMapping("/login")
    public Map<String, Object> login(@RequestBody Map<String, String> payload) {
        String username = payload.get("username");
        String password = payload.get("password");
        if (userStore.containsKey(username) && userStore.get(username).equals(password)) {
            return Map.of("success", true, "username", username);
        }
        return Map.of("success", false, "message", "Invalid credentials");
    }
}