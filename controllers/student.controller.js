import Student from "../models/student.model.js";

export const getStudents = async (req, res) => {
  const { page = 1, limit = 10, sort = "createdAt", order = "desc" } = req.query;
  const skip = (page - 1) * limit;

  try {
    const students = await Student.find()
      .sort({ [sort]: order === "asc" ? 1 : -1 })
      .skip(parseInt(skip))
      .limit(parseInt(limit));
    const total = await Student.countDocuments();
    res.json({ data: students, meta: { total, page: Number(page), limit: Number(limit) } });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createStudent = async (req, res) => {
  try {
    const { name, roll } = req.body;
    const student = new Student({ name, roll });
    const saved = await student.save();
    res.status(201).json(saved);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ message: "Student not found" });
    res.json(student);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const updateStudent = async (req, res) => {
  try {
    const { name, roll } = req.body;
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      { name, roll },
      { new: true, runValidators: true }
    );
    if (!student) return res.status(404).json({ message: "Student not found" });
    res.json(student);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) return res.status(404).json({ message: "Student not found" });
    res.json({ message: "Student deleted" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
