# Personal Brand Protection Tool

This repository contains the code for a cross‑platform mobile app (iOS and Android) and a backend API used to help individuals monitor their personal brand online. The tool allows users to enter their name, e‑mail address, usernames and images, and it will run periodic searches across public web sources to detect unauthorised or suspicious use of their identity. The project is organised as follows:

- `backend/` – A Python FastAPI service that exposes REST endpoints for user sign up, initiating scans, retrieving results and managing alerts.
- `frontend/` – A React Native (Expo) application that communicates with the backend, allows the user to trigger scans and displays results and notifications in a clean mobile interface.

## Features

- Create a profile with your name, e‑mail address, usernames and images.
- Launch one‑off or recurring scans to detect public profiles, impersonations or mentions across the web.
- View scan results along with a confidence score indicating how closely the match relates to your information.
- Receive in‑app notifications when new matches are detected.
- Manage multiple identities (personal, professional, business) in one place.

## Running the backend

The backend is written in Python using FastAPI. To run it locally you will need Python 3.8+ installed. From the root of the project run:

```bash
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload
```

This will start the API on `http://127.0.0.1:8000`. You can test the endpoints with `curl` or any API client.

## Running the frontend

The mobile application is built with Expo to target iOS and Android from a single codebase. To run it you will need Node 18+ and Yarn or npm installed. Run the following from the `frontend/` directory:

```bash
cd frontend
npm install
npm start
```

Expo will start a local development server. You can use the Expo Go app on your phone or an emulator to open the project. Make sure the backend is running and update the API base URL in `frontend/services/api.js` if necessary.

## Disclaimer

This project contains example code intended to illustrate how a personal brand protection tool could be structured. The `scanner` module in the backend currently uses placeholder logic; you must implement your own searching and monitoring logic using appropriate APIs, third‑party services or custom scrapers. Be mindful of legal and privacy implications when searching for personal information online.