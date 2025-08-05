import React from "react";
import type { Student } from "../types";

interface Props {
  students: Student[];
  handleEdit: (student: Student) => void;
  handleDelete: (id: string) => void;
}

const StudentList: React.FC<Props> = ({
  students,
  handleEdit,
  handleDelete,
}) => {
  return (
    <ul className="max-w-md mx-auto mt-6 space-y-4">
      {students.map((student) => (
        <li
          key={student.id}
          className="flex justify-between items-center p-4 bg-gray-100 rounded shadow"
        >
          <div>
            <p className="font-semibold">{student.name}</p>
            <p className="text-sm text-gray-600">{student.email}</p>
          </div>
          <div className="space-x-2">
            <button
              onClick={() => handleEdit(student)}
              className="px-3 py-1 bg-yellow-400 text-white rounded hover:bg-yellow-500"
            >
              Tahrirrlash
            </button>
            <button
              onClick={() => handleDelete(student.id)}
              className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
            >
              Ochirish
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default StudentList;
