package com.user.userCrudAssignment.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.user.userCrudAssignment.entity.User;

@Repository
public interface UserRepository extends JpaRepository<User, Long>{

}
