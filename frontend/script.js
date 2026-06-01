// API Configuration
const API_BASE_URL = 'http://localhost:5000/api';

// DOM Elements
const studentForm = document.getElementById('studentForm');
const searchInput = document.getElementById('searchInput');
const resetBtn = document.getElementById('resetBtn');
const studentsGrid = document.getElementById('studentsGrid');
const messageContainer = document.getElementById('messageContainer');
const loading = document.getElementById('loading');
const emptyState = document.getElementById('emptyState');

// State
let allStudents = [];
let isSearching = false;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  loadStudents();
  setupEventListeners();
});

// Setup Event Listeners
function setupEventListeners() {
  studentForm.addEventListener('submit', handleAddStudent);
  searchInput.addEventListener('input', handleSearch);
  resetBtn.addEventListener('click', handleReset);
}

// Load All Students
async function loadStudents() {
  showLoading(true);
  try {
    const response = await fetch(`${API_BASE_URL}/students`);
    const data = await response.json();

    if (data.success) {
      allStudents = data.data;
      displayStudents(allStudents);
      hideMessage();
    } else {
      showMessage(data.message || 'Error loading students', 'error');
      displayStudents([]);
    }
  } catch (error) {
    console.error('Error loading students:', error);
    showMessage('Failed to load students. Make sure the server is running.', 'error');
    displayStudents([]);
  } finally {
    showLoading(false);
  }
}

// Handle Add Student
async function handleAddStudent(e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const course = document.getElementById('course').value.trim();
  const age = document.getElementById('age').value.trim();

  // Validation
  if (!name || !email || !course || !age) {
    showMessage('Please fill in all fields', 'error');
    return;
  }

  if (age < 1 || age > 100) {
    showMessage('Age must be between 1 and 100', 'error');
    return;
  }

  try {
    const response = await fetch(`${API_BASE_URL}/students`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, email, course, age: parseInt(age) }),
    });

    const data = await response.json();

    if (data.success) {
      showMessage('Student added successfully!', 'success');
      studentForm.reset();
      loadStudents();
    } else {
      showMessage(data.message || 'Error adding student', 'error');
    }
  } catch (error) {
    console.error('Error adding student:', error);
    showMessage('Failed to add student', 'error');
  }
}

// Handle Search
async function handleSearch(e) {
  const searchTerm = e.target.value.trim();

  if (searchTerm.length === 0) {
    displayStudents(allStudents);
    isSearching = false;
    return;
  }

  isSearching = true;
  showLoading(true);

  try {
    const response = await fetch(`${API_BASE_URL}/students/search/${searchTerm}`);
    const data = await response.json();

    if (data.success) {
      displayStudents(data.data);
      hideMessage();
    } else {
      showMessage(data.message || 'Error searching students', 'error');
      displayStudents([]);
    }
  } catch (error) {
    console.error('Error searching students:', error);
    showMessage('Failed to search students', 'error');
    displayStudents([]);
  } finally {
    showLoading(false);
  }
}

// Handle Reset
function handleReset() {
  searchInput.value = '';
  isSearching = false;
  displayStudents(allStudents);
  hideMessage();
  loadStudents();
}

// Display Students
function displayStudents(students) {
  studentsGrid.innerHTML = '';

  if (students.length === 0) {
    emptyState.classList.remove('hidden');
    studentsGrid.style.display = 'none';
    return;
  }

  emptyState.classList.add('hidden');
  studentsGrid.style.display = 'grid';

  students.forEach((student) => {
    const studentCard = createStudentCard(student);
    studentsGrid.appendChild(studentCard);
  });
}

// Create Student Card
function createStudentCard(student) {
  const card = document.createElement('div');
  card.className = 'student-card';

  const createdDate = new Date(student.createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  card.innerHTML = `
    <div class="student-card-header">
      <h3>${escapeHtml(student.name)}</h3>
      <span class="student-id">${student._id.slice(-6).toUpperCase()}</span>
    </div>
    <div class="student-info">
      <div class="info-row">
        <span class="info-label">📧 Email:</span>
        <span class="info-value">${escapeHtml(student.email)}</span>
      </div>
      <div class="info-row">
        <span class="info-label">📚 Course:</span>
        <span class="info-value">${escapeHtml(student.course)}</span>
      </div>
      <div class="info-row">
        <span class="info-label">👤 Age:</span>
        <span class="info-value">${student.age} years</span>
      </div>
    </div>
    <div class="student-date">📅 Added: ${createdDate}</div>
    <div class="card-actions">
      <button class="btn btn-warning" onclick="handleEditStudent('${student._id}')">Edit</button>
      <button class="btn btn-danger" onclick="handleDeleteStudent('${student._id}', '${escapeHtml(student.name)}')">Delete</button>
    </div>
  `;

  return card;
}

// Handle Edit Student
async function handleEditStudent(studentId) {
  const student = allStudents.find((s) => s._id === studentId);
  if (!student) return;

  const modal = createEditModal(student);
  document.body.appendChild(modal);
  modal.classList.add('active');
}

// Create Edit Modal
function createEditModal(student) {
  const modal = document.createElement('div');
  modal.className = 'modal';

  modal.innerHTML = `
    <div class="modal-content">
      <div class="modal-header">
        <h2>Edit Student</h2>
        <button class="close-modal" onclick="this.closest('.modal').remove()">✕</button>
      </div>
      <form class="modal-form" onsubmit="submitEditStudent(event, '${student._id}')">
        <div class="form-group">
          <label for="editName">Name</label>
          <input 
            type="text" 
            id="editName" 
            value="${escapeHtml(student.name)}"
            required
          >
        </div>
        <div class="form-group">
          <label for="editEmail">Email</label>
          <input 
            type="email" 
            id="editEmail" 
            value="${escapeHtml(student.email)}"
            required
          >
        </div>
        <div class="form-group">
          <label for="editCourse">Course</label>
          <input 
            type="text" 
            id="editCourse" 
            value="${escapeHtml(student.course)}"
            required
          >
        </div>
        <div class="form-group">
          <label for="editAge">Age</label>
          <input 
            type="number" 
            id="editAge" 
            value="${student.age}"
            min="1"
            max="100"
            required
          >
        </div>
        <div class="modal-actions">
          <button type="submit" class="btn btn-primary">Update Student</button>
          <button type="button" class="btn btn-secondary" onclick="this.closest('.modal').remove()">Cancel</button>
        </div>
      </form>
    </div>
  `;

  // Close modal when clicking outside
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.remove();
    }
  });

  return modal;
}

// Submit Edit Student
async function submitEditStudent(e, studentId) {
  e.preventDefault();

  const name = document.getElementById('editName').value.trim();
  const email = document.getElementById('editEmail').value.trim();
  const course = document.getElementById('editCourse').value.trim();
  const age = document.getElementById('editAge').value.trim();

  if (!name || !email || !course || !age) {
    showMessage('Please fill in all fields', 'error');
    return;
  }

  try {
    const response = await fetch(`${API_BASE_URL}/students/${studentId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, email, course, age: parseInt(age) }),
    });

    const data = await response.json();

    if (data.success) {
      showMessage('Student updated successfully!', 'success');
      document.querySelector('.modal').remove();
      loadStudents();
    } else {
      showMessage(data.message || 'Error updating student', 'error');
    }
  } catch (error) {
    console.error('Error updating student:', error);
    showMessage('Failed to update student', 'error');
  }
}

// Handle Delete Student
async function handleDeleteStudent(studentId, studentName) {
  if (confirm(`Are you sure you want to delete ${studentName}?`)) {
    try {
      const response = await fetch(`${API_BASE_URL}/students/${studentId}`, {
        method: 'DELETE',
      });

      const data = await response.json();

      if (data.success) {
        showMessage('Student deleted successfully!', 'success');
        loadStudents();
      } else {
        showMessage(data.message || 'Error deleting student', 'error');
      }
    } catch (error) {
      console.error('Error deleting student:', error);
      showMessage('Failed to delete student', 'error');
    }
  }
}

// Show Message
function showMessage(message, type = 'info') {
  const messageEl = document.createElement('div');
  messageEl.className = `message ${type}`;
  messageEl.innerHTML = `
    <span>${escapeHtml(message)}</span>
    <button class="close-btn" onclick="this.parentElement.remove()">✕</button>
  `;

  messageContainer.innerHTML = '';
  messageContainer.appendChild(messageEl);

  // Auto-hide message after 5 seconds
  setTimeout(() => {
    messageEl.remove();
  }, 5000);
}

// Hide Message
function hideMessage() {
  messageContainer.innerHTML = '';
}

// Show Loading
function showLoading(show) {
  if (show) {
    loading.classList.remove('hidden');
  } else {
    loading.classList.add('hidden');
  }
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
