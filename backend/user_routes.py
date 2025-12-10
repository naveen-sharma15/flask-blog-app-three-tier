from flask import Blueprint, request, jsonify
from models import mysql
from jwt_utils import jwt_required
from aws_utils import upload_profile_image

user_bp = Blueprint("users", __name__)


# -------------------------------------------------------
# USER DASHBOARD DATA
# -------------------------------------------------------
@user_bp.route("/dashboard", methods=["GET"])
@jwt_required
def dashboard():
    user_id = request.user["user_id"]

    cur = mysql.connection.cursor()

    # User data
    cur.execute("SELECT name, profile_image FROM users WHERE id=%s", [user_id])
    user = cur.fetchone()

    if not user:
        return jsonify({"error": "User not found"}), 404

    # User posts
    cur.execute("""
        SELECT id, title, content, category 
        FROM posts WHERE user_id=%s ORDER BY id DESC
    """, [user_id])
    posts = cur.fetchall()

    post_list = [
        {
            "id": p[0],
            "title": p[1],
            "content": p[2],
            "category": p[3]
        }
        for p in posts
    ]

    return jsonify({
        "user": {
            "name": user[0],
            "profile_image": user[1]
        },
        "posts": post_list
    })


# -------------------------------------------------------
# GET CURRENT USER (Useful for React)
# -------------------------------------------------------
@user_bp.route("/me", methods=["GET"])
@jwt_required
def get_me():
    user_id = request.user["user_id"]

    cur = mysql.connection.cursor()
    cur.execute("SELECT id, name, email, profile_image FROM users WHERE id=%s", [user_id])
    u = cur.fetchone()

    if not u:
        return jsonify({"error": "User not found"}), 404

    return jsonify({
        "id": u[0],
        "name": u[1],
        "email": u[2],
        "profile_image": u[3]
    })


# -------------------------------------------------------
# UPLOAD PROFILE PICTURE (S3)
# -------------------------------------------------------
@user_bp.route("/upload-profile", methods=["POST"])
@jwt_required
def upload_profile():
    if "profile" not in request.files:
        return jsonify({"error": "No file uploaded"}), 400

    file = request.files["profile"]
    user_id = request.user["user_id"]

    # Upload to AWS S3
    image_url = upload_profile_image(file, user_id)

    if not image_url:
        return jsonify({"error": "Failed to upload image"}), 500

    # Save URL to DB
    cur = mysql.connection.cursor()
    cur.execute(
        "UPDATE users SET profile_image=%s WHERE id=%s",
        (image_url, user_id)
    )
    mysql.connection.commit()

    return jsonify({"image_url": image_url}), 200
