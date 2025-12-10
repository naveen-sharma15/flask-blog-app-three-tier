from flask import Blueprint, jsonify, request
from models import mysql
from jwt_utils import jwt_required
from aws_utils import notify_post_creation

post_bp = Blueprint("posts", __name__)


# ---------------------------
# CREATE POST
# ---------------------------
@post_bp.route("/posts", methods=["POST"])
@jwt_required
def create_post():
    data = request.get_json()

    if not data:
        return jsonify({"error": "Invalid JSON"}), 400

    title = data.get("title")
    content = data.get("content")
    category = data.get("category")
    user_id = request.user["user_id"]

    if not title or not content:
        return jsonify({"error": "Missing fields"}), 400

    cur = mysql.connection.cursor()
    cur.execute(
        "INSERT INTO posts (title, content, category, user_id) VALUES (%s, %s, %s, %s)",
        (title, content, category, user_id)
    )
    mysql.connection.commit()

    post_id = cur.lastrowid

    # SNS Notification
    notify_post_creation(request.user["name"], title)

    return jsonify({"message": "Post created", "post_id": post_id}), 201


# ---------------------------
# GET ALL POSTS
# ---------------------------
@post_bp.route("/posts", methods=["GET"])
def get_posts():
    cur = mysql.connection.cursor()
    cur.execute("""
        SELECT posts.id, posts.title, posts.content, posts.category, users.name
        FROM posts JOIN users ON posts.user_id = users.id
        ORDER BY posts.id DESC
    """)
    rows = cur.fetchall()

    posts = [
        {
            "id": r[0],
            "title": r[1],
            "content": r[2],
            "category": r[3],
            "author": r[4]
        }
        for r in rows
    ]

    return jsonify(posts)


# ---------------------------
# GET ONE POST
# ---------------------------
@post_bp.route("/posts/<int:id>", methods=["GET"])
def view_post(id):
    cur = mysql.connection.cursor()
    cur.execute("""
        SELECT posts.id, posts.title, posts.content, posts.category, users.name, posts.created_at
        FROM posts JOIN users ON posts.user_id = users.id
        WHERE posts.id=%s
    """, [id])

    row = cur.fetchone()

    if not row:
        return jsonify({"error": "Post not found"}), 404

    post = {
        "id": row[0],
        "title": row[1],
        "content": row[2],
        "category": row[3],
        "author": row[4],
        "created_at": row[5],
    }

    return jsonify(post)


# ---------------------------
# UPDATE POST
# ---------------------------
@post_bp.route("/posts/<int:id>", methods=["PUT"])
@jwt_required
def update_post(id):
    user_id = request.user["user_id"]
    data = request.get_json()

    # Check if owner
    cur = mysql.connection.cursor()
    cur.execute("SELECT user_id FROM posts WHERE id=%s", [id])
    row = cur.fetchone()

    if not row:
        return jsonify({"error": "Post not found"}), 404

    if row[0] != user_id:
        return jsonify({"error": "Unauthorized"}), 403

    # Update fields
    title = data.get("title")
    content = data.get("content")
    category = data.get("category")

    cur.execute(
        "UPDATE posts SET title=%s, content=%s, category=%s WHERE id=%s",
        (title, content, category, id)
    )
    mysql.connection.commit()

    return jsonify({"message": "Post updated"})


# ---------------------------
# DELETE POST
# ---------------------------
@post_bp.route("/posts/<int:id>", methods=["DELETE"])
@jwt_required
def delete_post(id):
    user_id = request.user["user_id"]

    cur = mysql.connection.cursor()
    cur.execute("SELECT user_id FROM posts WHERE id=%s", [id])
    row = cur.fetchone()

    if not row:
        return jsonify({"error": "Post not found"}), 404

    if row[0] != user_id:
        return jsonify({"error": "Unauthorized"}), 403

    cur.execute("DELETE FROM posts WHERE id=%s", [id])
    mysql.connection.commit()

    return jsonify({"message": "Post deleted"})
