package com.plugzy.ai.repository;

import com.plugzy.ai.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    // Derived Query: Find a user by email
    Optional<User> findByEmail(String email);

    // Derived Query: Check if an email already exists
    boolean existsByEmail(String email);
}
