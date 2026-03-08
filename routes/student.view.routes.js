import express from "express";
import Student from "../models/student.model.js";

const router = express.Router();

router.get("/students", async (req, res) => {
  try {
    const students = await Student.find().sort({ roll: 1 });
    res.render("students/index", { students });
  } catch (error) {
    res.status(500).send("Server Error");
  }
});

router.post("/students", async (req, res) => {
  try {
    const { name, roll } = req.body;
    await Student.create({ name, roll });
    res.redirect("/view/students");
  } catch (error) {
    res.status(400).send("Bad Request");
  }
});

router.get("/students/edit/:id", async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).send("Not Found");
    res.render("students/edit", { student });
  } catch (error) {
    res.status(400).send("Bad Request");
  }
});

router.post("/students/edit/:id", async (req, res) => {
  try {
    const { name, roll } = req.body;
    await Student.findByIdAndUpdate(req.params.id, { name, roll }, { runValidators: true });
    res.redirect("/view/students");
  } catch (error) {
    res.status(400).send("Bad Request");
  }
});

router.post("/students/delete/:id", async (req, res) => {
  try {
    await Student.findByIdAndDelete(req.params.id);
    res.redirect("/view/students");
  } catch (error) {
    res.status(400).send("Bad Request");
  }
});

export default router;
