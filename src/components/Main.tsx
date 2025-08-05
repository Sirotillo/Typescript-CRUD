import React, { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import FormControl from "./Form";
import StudentList from "./Students";
import type { Student } from "../types";

export default function MainComp() {
  const [students, setStudents] = useState<Student[]>([]);

  const [formData, setFormData] = useState<Omit<Student, "id">>({
    name: "",
    email: "",
    password: "",
    birthDate: "",
    gender: "",
  });

  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    if (isEditing) {
      const updated = students.map((student) =>
        student.id === editingId ? { id: editingId, ...formData } : student
      );
      setStudents(updated);
      setIsEditing(false);
      setEditingId(null);
    } else {
      const newStudent: Student = {
        id: uuidv4(),
        ...formData,
      };
      setStudents([...students, newStudent]);
    }

    setFormData({
      name: "",
      email: "",
      password: "",
      birthDate: "",
      gender: "",
    });
  };

  const handleDelete = (id: string) => {
    setStudents(students.filter((item) => item.id !== id));
  };

  const handleEdit = (student: Student) => {
    setFormData({
      name: student.name,
      email: student.email,
      password: student.password,
      birthDate: student.birthDate,
      gender: student.gender,
    });
    setEditingId(student.id);
    setIsEditing(true);
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold text-center mb-4">Talabalar CRUD</h1>

      <FormControl
        formData={formData}
        setFormData={setFormData}
        isEditing={isEditing}
        handleSubmit={handleSubmit}
      />

      <StudentList
        students={students}
        handleEdit={handleEdit}
        handleDelete={handleDelete}
      />
    </div>
  );
}
