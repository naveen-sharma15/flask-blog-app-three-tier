from flask import Blueprint, request, jsonify
from werkzeug.security import generate_password_hash, check_password_hash
from models import mysql
from jwt_utils import create_token

auth_bp = Blueprint("auth", __name__)

# SIGNUP
@auth_bp.route("/signup", methods=["POST"])
def signup():
    data = request.get_json()

    if not data:
        return jsonify({"error": "Invalid JSON"}), 400

    name = data.get("name")
    email = data.get("email")
    password = data.get("password")

    if not name or not email or not password:
        return jsonify({"error": "Missing fields"}), 400

    hashed_pw = generate_password_hash(password)

    cur = mysql.connection.cursor()

    try:
        cur.execute(
            "INSERT INTO users (name, email, password) VALUES (%s, %s, %s)",
            (name, email, hashed_pw)
        )
        mysql.connection.commit()
    except Exception as e:
        return jsonify({"error": "Email already exists"}), 400

    return jsonify({"message": "Signup successful"}), 201


# LOGIN
@auth_bp.route("/login", methods=["POST"])
def login():
    data = request.get_json()

    if not data:
        return jsonify({"error": "Invalid JSON"}), 400

    email = data.get("email")
    password = data.get("password")

    if not email or not password:
        return jsonify({"error": "Missing fields"}), 400

    cur = mysql.connection.cursor()
    cur.execute("SELECT * FROM users WHERE email=%s", [email])
    user = cur.fetchone()

    if not user:
        return jsonify({"error": "User not found"}), 404

    if not check_password_hash(user[3], password):
        return jsonify({"error": "Incorrect password"}), 401

    token = create_token(user_id=user[0], name=user[1])

    return jsonify({
        "token": token,
        "name": user[1],
        "user_id": user[0]
    }), 200
