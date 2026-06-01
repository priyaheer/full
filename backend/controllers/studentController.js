const Student = require('../models/Student');

// @desc    Create a new student
// @route   POST /api/students
// @access  Public
exports.createStudent = async (req, res, next) => {
  try {
    const { name, email, course, age } = req.body;

    // Validate required fields
    if (!name || !email || !course || !age) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields',
      });
    }

    // Check if student with email already exists
    const existingStudent = await Student.findOne({ email });
    if (existingStudent) {
      return res.status(400).json({
        success: false,
        message: 'Email already exists',
      });
    }

    const student = await Student.create({ name, email, course, age });

    res.status(201).json({
      success: true,
      message: 'Student created successfully',
      data: student,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message || 'Error creating student',
    });
  }
};

// @desc    Get all students
// @route   GET /api/students
// @access  Public
exports.getAllStudents = async (req, res, next) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: students.length,
      data: students,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Error fetching students',
    });
  }
};

// @desc    Get single student by ID
// @route   GET /api/students/:id
// @access  Public
exports.getStudentById = async (req, res, next) => {
  try {
    const student = await Student.findById(req.params.id);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found',
      });
    }

    res.status(200).json({
      success: true,
      data: student,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Error fetching student',
    });
  }
};

// @desc    Update student
// @route   PUT /api/students/:id
// @access  Public
exports.updateStudent = async (req, res, next) => {
  try {
    const { name, email, course, age } = req.body;

    // Find student
    let student = await Student.findById(req.params.id);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found',
      });
    }

    // Check if email is being changed and if new email already exists
    if (email && email !== student.email) {
      const existingEmail = await Student.findOne({ email });
      if (existingEmail) {
        return res.status(400).json({
          success: false,
          message: 'Email already exists',
        });
      }
    }

    // Update fields
    student = await Student.findByIdAndUpdate(
      req.params.id,
      { name, email, course, age },
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      message: 'Student updated successfully',
      data: student,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message || 'Error updating student',
    });
  }
};

// @desc    Delete student
// @route   DELETE /api/students/:id
// @access  Public
exports.deleteStudent = async (req, res, next) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Student deleted successfully',
      data: {},
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Error deleting student',
    });
  }
};

// @desc    Search students by name
// @route   GET /api/students/search/:name
// @access  Public
exports.searchStudents = async (req, res, next) => {
  try {
    const { name } = req.params;

    const students = await Student.find({
      name: { $regex: name, $options: 'i' },
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: students.length,
      data: students,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Error searching students',
    });
  }
};
