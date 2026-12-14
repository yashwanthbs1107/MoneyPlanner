
import os
from pathlib import Path

from dotenv import load_dotenv
from google.auth.transport.requests import Request
from google.oauth2 import id_token


env_path = Path(__file__).resolve().parents[2] / ".env"
load_dotenv(dotenv_path=env_path)

GOOGLE_CLIENT_ID = os.getenv("GOOGLE_CLIENT_ID")

if not GOOGLE_CLIENT_ID:
    raise RuntimeError("GOOGLE_CLIENT_ID is missing from .env")


def verify_google_token(token: str):
    try:
        payload = id_token.verify_oauth2_token(
            token,
            Request(),
            GOOGLE_CLIENT_ID,
        )

        # Require a verified email address.
        if not payload.get("email_verified"):
            return None

        if not payload.get("sub"):
            return None

        return payload

    except ValueError:
        return None
