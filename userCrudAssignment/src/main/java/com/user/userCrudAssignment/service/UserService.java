package com.user.userCrudAssignment.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.user.userCrudAssignment.entity.User;
import com.user.userCrudAssignment.repository.UserRepository;

@Service
public class UserService {
	
	@Autowired
	UserRepository userRepo;

	public User save(User user) {
		User user1=userRepo.save(user);
		return user1;
	}

	public List<User> getAll() {
		List<User> users=userRepo.findAll();
		return users;
	}

	public User getById(Long id) {
		User user=userRepo.findById(id).get();
		return user;
	}

	public void delete(Long id) {
		
		userRepo.deleteById(id);
	}

}
