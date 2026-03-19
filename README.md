# House Price Prediction System

A full-stack machine learning web application that predicts house prices based on user inputs such as area, number of bedrooms, bathrooms, floors, age, and location score.

This project is built with:

- **Frontend:** React + Vite
- **Backend:** FastAPI
- **Database:** MySQL
- **Machine Learning:** Python model for house price prediction
- **Containerization:** Docker + Docker Compose

---

## Features

- Predict house prices using a trained ML model
- Save every prediction to MySQL database
- View complete prediction history
- View a specific prediction by ID
- Clear all prediction history
- Responsive frontend with loading and error handling
- Dockerized backend, frontend, and database
- Easy full-stack setup using Docker Compose

---

## Tech Stack

### Frontend

- React
- Vite
- JavaScript
- CSS

### Backend

- FastAPI
- SQLAlchemy
- Pydantic
- Uvicorn

### Database

- MySQL 8

### DevOps / Deployment

- Docker
- Docker Compose

### Machine Learning

- Python prediction logic
- Trained model integrated into backend service

---

## Project Structure

```bash
house-price-ai/
│
├── backend/
│   ├── app/
│   │   ├── database/
│   │   │   └── connection.py
│   │   ├── model/
│   │   │   └── predictor.py
│   │   ├── models/
│   │   │   └── prediction_model.py
│   │   ├── routes/
│   │   │   └── prediction_routes.py
│   │   ├── schemas/
│   │   │   └── house_schema.py
│   │   ├── services/
│   │   │   └── prediction_service.py
│   │   └── main.py
│   ├── .env
│   ├── Dockerfile
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── PredictionForm.jsx
│   │   │   └── PredictionHistory.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── Dockerfile
│   ├── package.json
│   └── vite.config.js
│
├── docker-compose.yml
└── README.md

How It Works

User enters house details in the frontend form.

React sends data to FastAPI backend.

Backend passes data to the ML prediction function.

Predicted price is generated.

Result is saved in MySQL database.

Frontend displays the prediction.

Prediction history page shows all saved records.

Input Parameters

The model uses the following inputs:

area

bedrooms

bathrooms

floors

age

location_score

API Endpoints
Base URL
http://localhost:8000
Home
GET /

Response

{
  "message": "House Price Prediction API is running"
}
Health Check
GET /health

Response

{
  "status": "ok"
}
Predict House Price
POST /predict/

Request Body

{
  "area": 1500,
  "bedrooms": 3,
  "bathrooms": 2,
  "floors": 1,
  "age": 5,
  "location_score": 8
}

Response

{
  "message": "Prediction successful and saved to database",
  "prediction_id": 1,
  "predicted_price": 5420000.0
}
Get Prediction History
GET /predict/history
Get Prediction by ID
GET /predict/history/{prediction_id}
Delete All Prediction History
DELETE /predict/history

Response

{
  "message": "All prediction history deleted successfully",
  "deleted_count": 5
}
Frontend Pages
1. Prediction Form

Enter house details

Submit prediction request

Show loading state while predicting

Display predicted price

Show success or error messages

2. Prediction History

Display all saved predictions

Auto-refresh after creating a new prediction

Show loading and error states

Clear full history using delete endpoint

Environment Variables
Backend .env

Create a file at:

backend/.env

Add:

MYSQL_USER=root
MYSQL_PASSWORD=Password
MYSQL_HOST=mysql
MYSQL_PORT=3306
MYSQL_DB=house_price_db
DATABASE_URL=mysql+pymysql://root:Password@mysql/house_price_db
Frontend .env

Create a file at:

frontend/.env

Add:

VITE_API_BASE_URL=http://localhost:8000

For Docker production-style setup, this value may change depending on your frontend serving strategy.

Run Locally Without Docker
Backend

Go to backend folder:

cd backend

Create virtual environment:

python -m venv venv

Activate virtual environment:

Windows
venv\Scripts\activate
Mac/Linux
source venv/bin/activate

Install dependencies:

pip install -r requirements.txt

Run backend:

uvicorn app.main:app --reload

Backend will run on:

http://127.0.0.1:8000
Frontend

Go to frontend folder:

cd frontend

Install dependencies:

npm install

Run frontend:

npm run dev

Frontend will run on:

http://localhost:5173
Run With Docker Compose

Make sure Docker Desktop is running.

From project root, run:

docker-compose up --build

This starts:

MySQL container

FastAPI backend container

React frontend container

Services

Frontend: http://localhost:5173

Backend: http://localhost:8000

Swagger Docs: http://localhost:8000/docs

MySQL: exposed on port 3307

Docker Setup
Backend Dockerfile

Uses python:3.11-slim

Installs backend dependencies

Exposes port 8000

Runs FastAPI with Uvicorn

Frontend Dockerfile

Uses node:20-alpine

Installs frontend dependencies

Exposes port 5173

Runs Vite dev server with --host

Docker Compose

The full stack is connected using Docker Compose:

MySQL as database

Backend connected to MySQL using service name mysql

Frontend connected to backend via API base URL

Validation Rules

Frontend validation includes:

Area must be greater than 0

Bedrooms must be greater than 0

Bathrooms must be greater than 0

Floors must be greater than 0

Age cannot be negative

Location score must be between 1 and 10

Backend validation is handled using Pydantic schemas.

Testing Checklist

You can test the app using the following flow:

Prediction Testing

Open frontend

Enter valid house data

Submit prediction

Confirm predicted price appears

Confirm success message appears

History Testing

Go to prediction history page

Confirm new prediction is visible

Confirm history auto-refresh works after new prediction

Delete History Testing

Click clear history button

Confirm all records are removed

Confirm empty-state message appears

Backend Testing

You can also test APIs directly using:

Swagger UI

Postman

Browser for GET routes

Swagger:

http://localhost:8000/docs
Example Prediction Request
{
  "area": 2200,
  "bedrooms": 4,
  "bathrooms": 3,
  "floors": 2,
  "age": 6,
  "location_score": 9
}
Future Improvements

Planned professional improvements for the project:

Production frontend build with Nginx

Better UI styling and responsiveness

Authentication and user accounts

Filtering and searching prediction history

Export history to CSV or PDF

Model versioning

Unit and integration testing

CI/CD pipeline

Cloud deployment

Common Issues
1. Backend cannot connect to MySQL

This usually happens because MySQL is not ready yet when backend starts.

Solution:

Use retry logic in database connection

Restart containers if needed

2. CORS issues

Make sure FastAPI has CORS middleware enabled.

3. Frontend cannot reach backend

Check:

VITE_API_BASE_URL

backend port

Docker container networking

browser console errors

4. Docker import or module errors

Make sure:

file names are correct

route files export router

all imports match actual folder names

Learning Goals of This Project

This project demonstrates:

Full-stack ML application development

React frontend integration with FastAPI backend

REST API design

Database integration using SQLAlchemy

Docker-based development workflow

Real-world project structuring

Author

Dhruv Sharma

Computer Science Engineering student
Full-stack and Python project learner

License

This project is open-source and available under the MIT License.

Contributing

Contributions, ideas, and improvements are welcome.

To contribute:

Fork the repository

Create a feature branch

Commit your changes

Push your branch

Open a pull request

Screenshots

You can add screenshots here later:

Prediction form page

Prediction result

Prediction history page

Docker running containers

Swagger API docs

Example:

![Prediction Form](./screenshots/prediction-form.png)
![Prediction History](./screenshots/prediction-history.png)
Quick Start
git clone <your-repo-url>
cd house-price-ai
docker-compose up --build

Then open:

http://localhost:5173

http://localhost:8000/docs
```
