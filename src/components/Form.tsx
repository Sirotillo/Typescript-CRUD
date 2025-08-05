import React from "react";
import type { Student } from "../types";

interface Props {
  formData: Omit<Student, "id">;
  setFormData: React.Dispatch<React.SetStateAction<Omit<Student, "id">>>;
  isEditing: boolean;
  handleSubmit: (event: React.FormEvent) => void;
}

const FormControl: React.FC<Props> = ({
  formData,
  setFormData,
  isEditing,
  handleSubmit,
}) => {
  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md mx-auto p-4 bg-white shadow rounded space-y-4"
    >
      <input
        type="text"
        placeholder="Ism"
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        className="w-full p-2 border border-gray-300 rounded"
      />
      <input
        type="email"
        placeholder="Email"
        value={formData.email}
        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        className="w-full p-2 border border-gray-300 rounded"
      />
      <input
        type="password"
        placeholder="Parol"
        value={formData.password}
        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
        className="w-full p-2 border border-gray-300 rounded"
      />
      <input
        type="date"
        value={formData.birthDate}
        onChange={(e) =>
          setFormData({ ...formData, birthDate: e.target.value })
        }
        className="w-full p-2 border border-gray-300 rounded"
      />
      <select
        value={formData.gender}
        onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
        className="w-full p-2 border border-gray-300 rounded"
      >
        <option value="">Jinsni tanlang</option>
        <option value="Erkak">Erkak</option>
        <option value="Ayol">Ayol</option>
      </select>
      <button
        type="submit"
        className="w-full p-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
      >
        {isEditing ? "Yangilash" : "Qosshish"}
      </button>
    </form>
  );
};

export default FormControl;
