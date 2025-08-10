"""Simple scanning logic for demonstration.

The scanner module provides functions to search for a user's personal
information on the internet. In this MVP, the scanning logic is mocked to
generate deterministic examples. When implementing for real use cases you
should integrate with search APIs, social media graph queries and reverse
image search services.
"""

from typing import List
from random import random
from models import Match, User


def perform_scan(user: User, deep_scan: bool = False) -> List[Match]:
    """Perform a mock scan for the given user.

    Args:
        user: The user to scan for.
        deep_scan: Unused in this mock implementation but could alter the
            search depth or sources checked in a real system.

    Returns:
        A list of `Match` instances with made‑up data. The number of
        matches depends on how many usernames and images the user has
        provided. Each match includes a confidence score between 0 and 1.
    """
    matches: List[Match] = []

    # Create matches based on usernames
    for username in user.usernames:
        url = f"https://social.example.com/{username}"
        matches.append(
            Match(
                url=url,
                title=f"Possible profile for {user.name}",
                snippet=f"We found a profile matching username '{username}' on example social platform.",
                confidence=round(0.5 + random() * 0.5, 2),
            )
        )

    # Create matches based on e‑mail domain
    domain = user.email.split("@")[1]
    matches.append(
        Match(
            url=f"https://directory.example.com/{user.name.replace(' ', '_').lower()}",
            title="Directory listing",
            snippet=f"A public directory entry associated with {user.email}",
            confidence=round(0.4 + random() * 0.6, 2),
        )
    )

    # Simulate reverse image search results
    for i, img in enumerate(user.images):
        matches.append(
            Match(
                url=f"https://images.example.com/result/{user.id}/{i}",
                title="Possible image match",
                snippet="This image closely resembles one of your protected photos.",
                confidence=round(0.6 + random() * 0.4, 2),
            )
        )

    return matches