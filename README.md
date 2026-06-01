# Student Management System

A full-stack web application for managing student information built with Node.js, Express.js, MongoDB, HTML, CSS, and JavaScript.

## 🚀 Features

- ✅ **Create Students** - Add new student records
- ✅ **Read Students** - View all students or search by name
- ✅ **Update Students** - Edit student information
- ✅ **Delete Students** - Remove student records
- ✅ **Search Functionality** - Search students by name in real-time
- ✅ **Responsive Design** - Works on desktop, tablet, and mobile
- ✅ **Form Validation** - Client and server-side validation
- ✅ **Loading Indicators** - Visual feedback during API calls
- ✅ **Error Handling** - Comprehensive error messages
- ✅ **Success Messages** - User-friendly notifications

## 📋 Project Structure

```
student-management/
│
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection configuration
│   ├── controllers/
│   │   └── studentController.js  # Business logic for CRUD operations
│   ├── models/
│   │   └── Student.js            # MongoDB Student schema
│   ├── routes/
│   │   └── studentRoutes.js      # API routes
│   ├── middleware/
│   │   └── errorHandler.js       # Global error handling middleware
│   ├── server.js                 # Express server setup
│   ├── .env                      # Environment variables
│   └── package.json              # Backend dependencies
│
├── frontend/
│   ├── index.html               # HTML structure
│   ├── style.css                # CSS styling
│   └── script.js                # Frontend logic
│
└── README.md                    # Project documentation
```

## 🛠 Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **CORS** - Cross-origin resource sharing
- **Morgan** - HTTP request logger
- **dotenv** - Environment variable management

### Frontend
- **HTML5** - Markup
- **CSS3** - Styling (with Flexbox & Grid)
- **Vanilla JavaScript** - DOM manipulation and API calls
- **Fetch API** - HTTP requests

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account (or local MongoDB)
- Code editor (VS Code recommended)

### Backend Setup

1. Navigate to backend directory:
```bash
cd student-management/backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file with your MongoDB URI:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/student_management?retryWrites=true&w=majority
CORS_ORIGIN=http://localhost:3000
```

4. Start the backend server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

The server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd student-management/frontend
```

2. Start a local server (using Python):
```bash
# Python 3
python -m http.server 3000

# Python 2
python -m SimpleHTTPServer 3000
```

Or use any other local server (VS Code Live Server, node http-server, etc.)

The frontend will be available at `http://localhost:3000`

## 🔌 API Endpoints

### Base URL: `http://localhost:5000/api`

#### Students Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/students` | Get all students |
| GET | `/students/:id` | Get student by ID |
| POST | `/students` | Create new student |
| PUT | `/students/:id` | Update student |
| DELETE | `/students/:id` | Delete student |
| GET | `/students/search/:name` | Search students by name |

#### Example Requests

**Create Student (POST)**
```bash
curl -X POST http://localhost:5000/api/students \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "course": "Computer Science",
    "age": 20
  }'
```

**Get All Students (GET)**
```bash
curl http://localhost:5000/api/students
```

**Update Student (PUT)**
```bash
curl -X PUT http://localhost:5000/api/students/63f7c8d9e4b5a6c7d8e9f0g1 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Jane Doe",
    "email": "jane@example.com",
    "course": "Data Science",
    "age": 21
  }'
```

**Delete Student (DELETE)**
```bash
curl -X DELETE http://localhost:5000/api/students/63f7c8d9e4b5a6c7d8e9f0g1
```

**Search Students (GET)**
```bash
curl http://localhost:5000/api/students/search/John
```

## 📊 Database Schema

### Student Model
```javascript
{
  _id: ObjectId,
  name: String (required, min 2 chars),
  email: String (required, unique, valid email),
  course: String (required),
  age: Number (required, 1-100),
  createdAt: DateTime (auto),
  updatedAt: DateTime (auto)
}
```

## 🎨 Frontend Features

### Dashboard
- Clean and modern interface
- Responsive grid layout for student cards
- Real-time search functionality
- Add student form on sidebar

### Student Cards
- Display student information
- Quick edit and delete buttons
- Student ID badge
- Creation date
- Hover effects and animations

### Form Validation
- Client-side validation on add/edit form
- Email format validation
- Age range validation (1-100)
- Required field validation
- Server-side validation with error messages

### Notifications
- Success messages (green)
- Error messages (red)
- Info messages (blue)
- Auto-dismiss after 5 seconds
- Manual close button

## 🔒 Error Handling

### Server-Side
- Input validation
- Database error handling
- Duplicate email prevention
- Proper HTTP status codes
- Detailed error messages

### Client-Side
- Form validation
- Network error handling
- User-friendly error messages
- Loading states
- Try-catch blocks

## 📱 Responsive Design

- **Desktop** (1200px+) - Full layout with sidebar
- **Tablet** (768px-1199px) - Adjusted spacing
- **Mobile** (Below 768px) - Single column layout
- **Small Mobile** (Below 480px) - Compact design

## 🚀 Deployment

### Backend Deployment (Heroku)
1. Install Heroku CLI
2. Login: `heroku login`
3. Create app: `heroku create app-name`
4. Set environment variables: `heroku config:set MONGODB_URI=your_uri`
5. Deploy: `git push heroku main`

### Frontend Deployment (Vercel/Netlify)
1. Update `API_BASE_URL` in script.js to deployed backend
2. Deploy frontend to Vercel or Netlify

## 🔐 Security Considerations

- ✅ CORS enabled for specific origins
- ✅ Input validation (client & server)
- ✅ XSS protection with HTML escaping
- ✅ Error messages don't expose sensitive data
- ⚠️ TODO: Add JWT authentication
- ⚠️ TODO: Add rate limiting
- ⚠️ TODO: Add HTTPS in production

## 📝 Future Enhancements

- [ ] User authentication and authorization
- [ ] Role-based access control
- [ ] Student grades and marks tracking
- [ ] CSV export functionality
- [ ] Batch upload students
- [ ] Email notifications
- [ ] Advanced filtering and sorting
- [ ] Dashboard analytics
- [ ] Student attendance tracking
- [ ] Mobile app (React Native)

## 🤝 Contributing

Feel free to fork, modify, and use this project for learning purposes.

## 📄 License

This project is open source and available under the MIT License.

## 📞 Support

For issues or questions, please open an issue in the repository.

---

**Happy Coding! 🎓**
