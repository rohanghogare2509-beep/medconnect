# MediConnect 🏥

A modern, full-stack medical booking platform for scheduling doctor appointments and lab tests. Built with Django REST Framework, React, and MongoDB.

## 🌟 Features

- **Doctor Appointments**: Browse and book appointments with available doctors
- **Lab Tests**: Schedule diagnostic lab tests from a curated list
- **User Authentication**: Simple name-based sign-in with persistent sessions
- **Dashboard**: View all your bookings in one place
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Real-time Updates**: Bookings display immediately after confirmation
- **Professional UI**: Clean, modern interface with smooth animations

## 🛠️ Tech Stack

### Backend
- **Framework**: Django 6.0 with Django REST Framework
- **Database**: MongoDB with PyMongo
- **Language**: Python 3.12
- **Server**: Django Development Server

### Frontend
- **Framework**: React 19 with Hooks
- **Routing**: React Router DOM v6.20.0
- **Build Tool**: Vite 7.2.4
- **Styling**: Custom CSS with responsive design
- **HTTP Client**: Axios
- **State Management**: React Context API

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Python 3.12+** - [Download](https://www.python.org/downloads/)
- **Node.js 18+** - [Download](https://nodejs.org/)
- **MongoDB** - [Download](https://www.mongodb.com/try/download/community)
- **Git** - [Download](https://git-scm.com/)

## 🚀 Installation & Setup

### Step 1: Clone the Repository

```bash
git clone https://github.com/rohanghogare2509-beep/medconnect.git
cd medconnect
```

### Step 2: Backend Setup

#### 2.1 Create a Virtual Environment

```bash
python -m venv venv
```

#### 2.2 Activate Virtual Environment

**On Windows:**
```bash
venv\Scripts\activate
```

**On macOS/Linux:**
```bash
source venv/bin/activate
```

#### 2.3 Install Python Dependencies

```bash
pip install -r requirements.txt
```

#### 2.4 Configure MongoDB Connection

Open `medconnect/mongo.py` and ensure your MongoDB connection string is correct:

```python
from pymongo import MongoClient

# Update with your MongoDB URI if needed
client = MongoClient('mongodb://localhost:27017/')
db = client['medconnect']
```

#### 2.5 Run Database Migrations

```bash
python manage.py migrate
```

#### 2.6 Start Django Development Server

```bash
python manage.py runserver
```

The backend will be available at: **http://127.0.0.1:8000**

### Step 3: Frontend Setup

#### 3.1 Navigate to Frontend Directory

```bash
cd frontend
```

#### 3.2 Install Node Dependencies

```bash
npm install
```

#### 3.3 Create Environment Configuration

Create a `.env` file in the `frontend` directory:

```env
VITE_API_BASE=http://127.0.0.1:8000
```

#### 3.4 Start Development Server

```bash
npm run dev
```

The frontend will be available at: **http://localhost:5173**

## 📁 Project Structure

```
medconnect/
├── backend/
│   ├── appointment/
│   │   ├── migrations/
│   │   ├── __init__.py
│   │   ├── admin.py
│   │   ├── apps.py
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── views.py
│   │   └── tests.py
│   ├── lab/
│   │   ├── migrations/
│   │   ├── __init__.py
│   │   ├── admin.py
│   │   ├── apps.py
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── views.py
│   │   └── tests.py
│   ├── medconnect/
│   │   ├── __init__.py
│   │   ├── settings.py
│   │   ├── urls.py
│   │   ├── asgi.py
│   │   ├── wsgi.py
│   │   └── mongo.py
│   ├── manage.py
│   ├── db.sqlite3
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   └── SignInModal.jsx
│   │   ├── contexts/
│   │   │   └── UserContext.jsx
│   │   ├── pages/
│   │   │   ├── HomePage.jsx
│   │   │   ├── BookDoctorPage.jsx
│   │   │   ├── LabTestsPage.jsx
│   │   │   └── DashboardPage.jsx
│   │   ├── styles/
│   │   │   └── SignInModal.css
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env
│   ├── package.json
│   ├── vite.config.js
│   └── index.html
├── README.md
└── .gitignore
```

## 🔌 API Endpoints

### Doctor Appointments

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/appointment/doctors/` | Get list of available doctors |
| GET | `/appointment/?patient_name=<name>` | Get user's appointments |
| POST | `/appointment/` | Book a new appointment |

**POST Body Example:**
```json
{
  "patient_name": "John Doe",
  "doctor_name": "Dr. Sarah Johnson",
  "department": "Cardiology",
  "date": "2025-12-30",
  "time": "14:30"
}
```

### Lab Tests

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/lab/tests/` | Get list of available lab tests |
| GET | `/lab/?patient_name=<name>` | Get user's lab bookings |
| POST | `/lab/` | Book a new lab test |

**POST Body Example:**
```json
{
  "patient_name": "John Doe",
  "test_name": "Complete Blood Count (CBC)",
  "date": "2025-12-30",
  "time": "09:00"
}
```

## 🎯 How to Use the Application

### First Time Users

1. **Visit Home Page**: Open http://localhost:5173/
2. **Sign In**: Click "Sign In" or "Get Started" button in header
3. **Enter Name**: Type your name in the modal and click "Sign In & Continue"
4. **Browse Services**: 
   - **Book Doctor**: Select a doctor, choose date/time, and book
   - **Lab Tests**: Select tests, choose date/time, and book
5. **View Dashboard**: Check your bookings in the Dashboard page

### Existing Users

1. **Sign In**: Click header button and enter your name
2. **Navigate**: Use navigation menu to book appointments/tests
3. **Dashboard**: All your bookings are visible in real-time
4. **Sign Out**: Click "Sign Out" to logout

## 🔒 User Data

- Patient names are stored in **localStorage** for persistent sessions
- All bookings are saved in **MongoDB** with patient information
- Sign out clears local session but keeps all booking history

## 📦 Available Commands

### Backend Commands

```bash
# Start development server
python manage.py runserver

# Make migrations
python manage.py makemigrations

# Run migrations
python manage.py migrate

# Create superuser
python manage.py createsuperuser

# Open Django shell
python manage.py shell

# Run tests
python manage.py test
```

### Frontend Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linting (if configured)
npm run lint
```

## 🗄️ MongoDB Collections

### appointments Collection
```json
{
  "_id": ObjectId,
  "patient_name": "string",
  "doctor_name": "string",
  "department": "string",
  "date": "string (YYYY-MM-DD)",
  "time": "string (HH:mm)"
}
```

### lab_bookings Collection
```json
{
  "_id": ObjectId,
  "patient_name": "string",
  "test_name": "string",
  "date": "string (YYYY-MM-DD)",
  "time": "string (HH:mm)"
}
```

## 🐛 Troubleshooting

### Backend Issues

**Port 8000 already in use:**
```bash
python manage.py runserver 8001
```

**MongoDB connection error:**
- Ensure MongoDB is running: `mongod`
- Verify connection string in `medconnect/mongo.py`

**CORS errors:**
- Check `CORS_ALLOWED_ORIGINS` in `medconnect/settings.py`

### Frontend Issues

**Port 5173 already in use:**
```bash
npm run dev -- --port 5174
```

**API calls failing:**
- Verify backend is running on http://127.0.0.1:8000
- Check `.env` file has correct `VITE_API_BASE`
- Clear browser cache and reload

**Module not found:**
```bash
rm -rf node_modules package-lock.json
npm install
```

## 🚀 Deployment

### Deploy Backend (Django)

1. Set `DEBUG = False` in settings.py
2. Collect static files: `python manage.py collectstatic`
3. Use production server (Gunicorn, uWSGI)
4. Configure environment variables

### Deploy Frontend (React)

1. Build production bundle: `npm run build`
2. Deploy `dist/` folder to hosting (Vercel, Netlify, GitHub Pages)
3. Update `VITE_API_BASE` with production API URL

## 📝 Environment Variables

Create `.env` files in both directories:

**Backend (.env in root):**
```env
DEBUG=True
ALLOWED_HOSTS=127.0.0.1,localhost
MONGODB_URI=mongodb://localhost:27017/
SECRET_KEY=your-secret-key-here
```

**Frontend (frontend/.env):**
```env
VITE_API_BASE=http://127.0.0.1:8000
```

## 📄 Requirements

### Python (requirements.txt)
```
Django==6.0.0
djangorestframework==3.14.0
django-cors-headers==4.3.1
pymongo==4.6.0
python-dotenv==1.0.0
```

### Node (package.json)
```json
{
  "dependencies": {
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "react-router-dom": "^6.20.0",
    "axios": "^1.6.0"
  },
  "devDependencies": {
    "vite": "^7.2.0",
    "@vitejs/plugin-react": "^4.2.0"
  }
}
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/YourFeature`
3. Commit changes: `git commit -m 'Add YourFeature'`
4. Push to branch: `git push origin feature/YourFeature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💻 Author

**Your Name** - [GitHub](https://github.com/yourusername)

## 📧 Support

For support, email support@medconnect.com or open an issue on GitHub.

## 🙏 Acknowledgments

- Django REST Framework for the powerful API framework
- React for the interactive UI
- MongoDB for flexible data storage
- Vite for lightning-fast builds

---

**Last Updated**: December 25, 2025

**Version**: 1.0.0
