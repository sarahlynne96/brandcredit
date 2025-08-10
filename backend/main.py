"""Main application module for the FastAPI backend.

This module wires together the Pydantic models, in‑memory database and
scanner functions into a simple REST API. It is intentionally minimal
and designed for educational purposes. In a production environment you
would add proper authentication, rate limiting and persistent storage.
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from typing import List

from models import UserCreate, User, ScanRequest, ScanResult, Alert
from database import (
    create_user,
    get_user,
    list_users,
    save_scan,
    get_scan,
    list_scans_for_user,
    list_alerts_for_user,
)
from utils.scanner import perform_scan


app = FastAPI(title="Personal Brand Protection API", version="0.1.0")

# Allow requests from any origin in development. Restrict this in production.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
async def root():
    """Simple health check endpoint."""
    return {"message": "Personal Brand Protection API is running"}


@app.post("/users", response_model=User)
async def api_create_user(user_create: UserCreate):
    """Create a new user record.

    A new integer ID is assigned automatically and returned. The
    `images` field should contain publicly accessible URLs; file upload
    support would require additional implementation.
    """
    user = create_user(user_create)
    return user


@app.get("/users", response_model=List[User])
async def api_list_users():
    """Return all users currently stored in memory."""
    return list_users()


@app.get("/users/{user_id}", response_model=User)
async def api_get_user(user_id: int):
    """Return a single user by ID."""
    user = get_user(user_id)
    if user is None:
        raise HTTPException(status_code=404, detail="User not found")
    return user


@app.post("/scans", response_model=ScanResult)
async def api_create_scan(scan_request: ScanRequest):
    """Initiate a new scan for the specified user."""
    user = get_user(scan_request.user_id)
    if user is None:
        raise HTTPException(status_code=404, detail="User not found")
    matches = perform_scan(user, deep_scan=scan_request.deep_scan)
    scan = save_scan(user.id, matches)
    return scan


@app.get("/scans/{scan_id}", response_model=ScanResult)
async def api_get_scan(scan_id: int):
    """Return the results of a previously executed scan."""
    scan = get_scan(scan_id)
    if scan is None:
        raise HTTPException(status_code=404, detail="Scan not found")
    return scan


@app.get("/users/{user_id}/scans", response_model=List[ScanResult])
async def api_list_user_scans(user_id: int):
    """List all scans for a given user."""
    user = get_user(user_id)
    if user is None:
        raise HTTPException(status_code=404, detail="User not found")
    return list_scans_for_user(user_id)


@app.get("/users/{user_id}/alerts", response_model=List[Alert])
async def api_list_user_alerts(user_id: int):
    """List all alerts for a given user."""
    user = get_user(user_id)
    if user is None:
        raise HTTPException(status_code=404, detail="User not found")
    return list_alerts_for_user(user_id)