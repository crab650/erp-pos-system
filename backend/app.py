from flask import Flask, request, jsonify
from flask_cors import CORS
import os
import base64
import hashlib
import hmac
import json
import time


def load_env_file(path=".env"):
    if not os.path.exists(path):
        return

    with open(path, "r", encoding="utf-8") as env_file:
        for line in env_file:
            line = line.strip()

            if not line or line.startswith("#") or "=" not in line:
                continue

            key, value = line.split("=", 1)
            os.environ.setdefault(key.strip(), value.strip().strip('"').strip("'"))


load_env_file()

app = Flask(__name__)
CORS(app)

API_USERNAME = os.getenv("API_USERNAME", "")
API_PASSWORD = os.getenv("API_PASSWORD", "")
AUTH_SECRET = os.getenv("AUTH_SECRET", "change-this-dev-secret")
TOKEN_EXPIRES_SECONDS = int(os.getenv("TOKEN_EXPIRES_SECONDS", "28800"))


def base64url_encode(value):
    return base64.urlsafe_b64encode(value).decode("utf-8").rstrip("=")

def base64url_decode(value):
    padding = "=" * (-len(value) % 4)
    return base64.urlsafe_b64decode(value + padding)

def sign_payload(payload):
    message = json.dumps(payload, separators=(",", ":"), sort_keys=True).encode("utf-8")
    signature = hmac.new(AUTH_SECRET.encode("utf-8"), message, hashlib.sha256).digest()
    return f"{base64url_encode(message)}.{base64url_encode(signature)}"

def verify_token(token):
    try:
        payload_part, signature_part = token.split(".", 1)
        payload_bytes = base64url_decode(payload_part)
        expected_signature = hmac.new(
            AUTH_SECRET.encode("utf-8"),
            payload_bytes,
            hashlib.sha256
        ).digest()

        if not hmac.compare_digest(base64url_decode(signature_part), expected_signature):
            return None

        payload = json.loads(payload_bytes.decode("utf-8"))

        if payload.get("exp", 0) < int(time.time()):
            return None

        return payload
    except Exception:
        return None

def create_access_token(username):
    now = int(time.time())
    payload = {
        "sub": username,
        "role": "admin",
        "iat": now,
        "exp": now + TOKEN_EXPIRES_SECONDS
    }

    return sign_payload(payload), payload

def current_user_from_bearer_token():
    auth_header = request.headers.get("Authorization", "")

    if not auth_header.startswith("Bearer "):
        return None

    token = auth_header.replace("Bearer ", "", 1).strip()
    return verify_token(token)

def require_auth():
    user = current_user_from_bearer_token()

    if user is None:
        return None, error_response(
            401,
            "UNAUTHORIZED",
            "Missing, invalid, or expired access token."
        )

    return user, None

def error_response(http_status, error_code, message):
    return jsonify({
        "status": "error",
        "error_code": error_code,
        "message": message
    }), http_status

@app.route("/api/auth/login", methods=["POST"])
def login():
    data = request.get_json(silent=True)

    if not data:
        return error_response(
            400,
            "INVALID_PAYLOAD",
            "Request body must be valid JSON."
        )

    username = data.get("username", "")
    password = data.get("password", "")

    if username != API_USERNAME or password != API_PASSWORD:
        return error_response(
            401,
            "INVALID_CREDENTIALS",
            "Wrong username or password."
        )

    token, payload = create_access_token(username)

    return jsonify({
        "status": "success",
        "token": token,
        "expiresAt": payload["exp"],
        "user": {
            "username": username,
            "role": payload["role"]
        }
    })

@app.route("/api/auth/me", methods=["GET"])
def me():
    user, auth_error = require_auth()
    if auth_error:
        return auth_error

    return jsonify({
        "status": "success",
        "user": {
            "username": user["sub"],
            "role": user["role"]
        },
        "expiresAt": user["exp"]
    })

if __name__ == "__main__":
    app.run(debug=True, port=5000)
