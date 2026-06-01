const express = require('express');
const router = express.Router();
const {
  createStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
  searchStudents,
} = require('../controllers/studentController');

// CRUD Routes
router.post('/', createStudent);
router.get('/', getAllStudents);
router.get('/search/:name', searchStudents);
router.get('/:id', getStudentById);
router.put('/:id', updateStudent);
router.delete('/:id', deleteStudent);

module.exports = router;
