package com.example.employee_management_system.controller;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.employee_management_system.entity.Admin;
import com.example.employee_management_system.repository.AdminRepository;

@RestController
@RequestMapping("admin")
@CrossOrigin
public class AdminController {
	@Autowired
	private AdminRepository database;
	
	@GetMapping
	public Admin getAdmin() {
		return database.findById(1).get();
	}
}
