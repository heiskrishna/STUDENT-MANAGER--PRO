package com.example.studentapp.service;

import com.example.studentapp.model.Student;
import com.example.studentapp.repository.StudentRepository;
import com.example.studentapp.exception.ResourceNotFoundException;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class StudentService {
    private final StudentRepository repo;

    public StudentService(StudentRepository repo) {
        this.repo = repo;
    }

    public List<Student> getAllStudents() {
        return repo.findAll();
    }

    public Student getStudentById(Long id) {
        return repo.findById(id).orElseThrow(() -> new ResourceNotFoundException("Student not found with id " + id));
    }

    public Student createStudent(Student student) {
        return repo.save(student);
    }

    public Student updateStudent(Long id, Student updated) {
        Student student = getStudentById(id);
        student.setFirstName(updated.getFirstName());
        student.setLastName(updated.getLastName());
        student.setEmail(updated.getEmail());
        student.setCourse(updated.getCourse());
        student.setYear(updated.getYear());
        return repo.save(student);
    }

    public void deleteStudent(Long id) {
        Student student = getStudentById(id);
        repo.delete(student);
    }

    public List<Student> searchByName(String name) {
        List<Student> result = new ArrayList<>();
        result.addAll(repo.findByFirstNameContainingIgnoreCase(name));
        result.addAll(repo.findByLastNameContainingIgnoreCase(name));
        return result;
    }
}
