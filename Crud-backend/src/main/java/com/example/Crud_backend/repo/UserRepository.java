package com.example.Crud_backend.repo;

import com.example.Crud_backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository

public interface UserRepository extends JpaRepository<User,Long> {

     User findByEmail(String email);
}
