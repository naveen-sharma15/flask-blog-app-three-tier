import jwt
import datetime
from flask import request, jsonify
from functools import wraps
from config import Config

def create_token(user_id, name):
    payload = {
        "user_id": user_id,
        "name": name,
        "exp": datetime.datetime.utcnow() + datetime.timedelta(hours=24)
    }
    return jwt.encode(payload, Config.JWT_SECRET, algorithm=Config.JWT_ALGO)


def decode_token(token):
    return jwt.decode(token, Config.JWT_SECRET, algorithms=[Config.JWT_ALGO])


def jwt_required(f):
    @wraps(f)
    def wrapper(*args, **kwargs):
        auth = request.headers.get("Authorization")

        if not auth or not auth.startswith("Bearer "):
            return jsonify({"error": "Token missing"}), 401

        token = auth.split(" ")[1]

        try:
            decoded = decode_token(token)
        except jwt.ExpiredSignatureError:
            return jsonify({"error": "Token expired"}), 401
        except jwt.DecodeError:
            return jsonify({"error": "Invalid token"}), 401
        except Exception:
            return jsonify({"error": "Token error"}), 401

        request.user = decoded
        return f(*args, **kwargs)

    return wrapper
