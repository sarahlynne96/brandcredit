"""Pydantic models defining the request and response schema for the API.

These models centralise the data structures used by the backend. Keeping them in a
separate module makes it easier to evolve the API over time and ensures
consistency across routes.
"""

from typing import List, Optional
from pydantic import BaseModel, EmailStr, HttpUrl, Field


class UserCreate(BaseModel):
    """Model used when a client first signs up to the service.

    The `images` field holds URLs or base64 strings representing the
    photographs or logos the user wants to protect. For simplicity, the
    backend does not validate or store the actual files in this MVP.
    """

    name: str = Field(..., description="The user's full name")
    email: EmailStr = Field(..., description="The user's primary email address")
    usernames: List[str] = Field(default_factory=list, description="A list of usernames or handles to monitor")
    images: List[HttpUrl] = Field(default_factory=list, description="List of image URLs used for reverse image search")


class User(UserCreate):
    """A user record returned by the API once created."""

    id: int = Field(..., description="Unique identifier for the user")


class Match(BaseModel):
    """Represents a single match found during a scan. A match could be a
    social media profile, a website mention or an unauthorised use of a
    photograph. The `confidence` field indicates how closely this match
    corresponds to the user's information (0 to 1)."""

    url: HttpUrl = Field(..., description="URL of the match")
    title: str = Field(..., description="Title or short description of the matched content")
    snippet: str = Field(..., description="Brief snippet explaining why this was flagged")
    confidence: float = Field(..., ge=0.0, le=1.0)


class ScanRequest(BaseModel):
    """Request body used to initiate a scan. The `user_id` must correspond to an
    existing user. Optionally a `deep_scan` flag can be set to perform a
    more comprehensive (and slower) search."""

    user_id: int = Field(..., description="Identifier of the user to scan for")
    deep_scan: bool = Field(default=False, description="Whether to perform a more comprehensive scan")


class ScanResult(BaseModel):
    """Represents the result of a scan."""

    scan_id: int = Field(..., description="Identifier for this scan operation")
    user_id: int = Field(..., description="User for which the scan was performed")
    matches: List[Match] = Field(default_factory=list, description="List of matches found during the scan")
    created_at: str = Field(..., description="ISO formatted timestamp when the scan was executed")


class Alert(BaseModel):
    """Represents a new match notification delivered to the user."""

    id: int = Field(..., description="Unique identifier for the alert")
    user_id: int = Field(..., description="User to whom this alert belongs")
    match: Match = Field(..., description="Details of the match that triggered the alert")
    created_at: str = Field(..., description="ISO timestamp when the alert was created")