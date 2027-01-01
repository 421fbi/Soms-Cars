# Soms Cars

A simple car dealership web application built with React and Flask.

## About

Soms Cars is a web application where users can browse a car collection, add new cars and sell existing ones.

This project is part of my programming learning journey.

## Features

- View available cars
- Add new cars to the collection
- Sell existing cars
- React frontend
- Flask REST API
- Docker backend

## Tech Stack

| Technology | Purpose |
|---|---|
| React | Frontend |
| JavaScript | Application logic |
| CSS | Styling |
| Python | Backend |
| Flask | REST API |
| Docker | Containerization |

## Project Structure

```text
Soms-Cars/
├── FrontEnd/
│   └── src/
│       ├── App.jsx
│       ├── App.css
│       ├── Add.jsx
│       └── Sell.jsx
│
├── BackEnd/
│   ├── app.py
│   ├── Dockerfile
│   └── requirements.txt
│
└── docker-compose.yml
```

## Getting Started

### Backend

```bash
docker compose up --build -d
```

### Frontend

```bash
cd FrontEnd
npm install
npm run dev
```

Open:

http://localhost:5173

(Sometimes the server is dead because it's running on YOUR  laptop.)

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/cars` | Get all cars |
| POST | `/cars` | Add a car |
| DELETE | `/cars/<id>` | Sell/remove a car |

## Author

Created by 421fbi.
With ABSOLUTLEY No Team

Learning, building and improving one project at a time. 




























(another project is coming soon)
