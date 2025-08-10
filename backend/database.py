"""A simple in-memory datastore.

This module acts as a stand‑in for a real database. For a production
deployment you would typically use an actual database such as PostgreSQL,
MySQL or SQLite. The functions provided here manage users, scans and
alerts using Python dictionaries and lists. Note that this data will not
persist across process restarts.
"""

from typing import Dict, List
from datetime import datetime
from models import User, UserCreate, ScanResult, Alert, Match

_users: Dict[int, User] = {}
_scans: Dict[int, ScanResult] = {}
_alerts: Dict[int, Alert] = {}

_user_counter: int = 0
_scan_counter: int = 0
_alert_counter: int = 0


def create_user(user_create: UserCreate) -> User:
    """Create a new user and return the stored record."""
    global _user_counter
    _user_counter += 1
    user = User(id=_user_counter, **user_create.dict())
    _users[user.id] = user
    return user


def get_user(user_id: int) -> User:
    return _users.get(user_id)


def list_users() -> List[User]:
    return list(_users.values())


def save_scan(user_id: int, matches: List[Match]) -> ScanResult:
    """Persist a scan and return the stored result."""
    global _scan_counter
    _scan_counter += 1
    scan = ScanResult(
        scan_id=_scan_counter,
        user_id=user_id,
        matches=matches,
        created_at=datetime.utcnow().isoformat(),
    )
    _scans[scan.scan_id] = scan
    # create alerts for each match
    for match in matches:
        create_alert(user_id, match)
    return scan


def get_scan(scan_id: int) -> ScanResult:
    return _scans.get(scan_id)


def list_scans_for_user(user_id: int) -> List[ScanResult]:
    return [scan for scan in _scans.values() if scan.user_id == user_id]


def create_alert(user_id: int, match: Match) -> Alert:
    """Create an alert for a given match."""
    global _alert_counter
    _alert_counter += 1
    alert = Alert(
        id=_alert_counter,
        user_id=user_id,
        match=match,
        created_at=datetime.utcnow().isoformat(),
    )
    _alerts[alert.id] = alert
    return alert


def get_alert(alert_id: int) -> Alert:
    return _alerts.get(alert_id)


def list_alerts_for_user(user_id: int) -> List[Alert]:
    return [alert for alert in _alerts.values() if alert.user_id == user_id]