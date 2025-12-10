from flask import Flask
from flask_cors import CORS
from config import Config
from models import mysql, create_tables
from auth_routes import auth_bp
from post_routes import post_bp
from user_routes import user_bp

app = Flask(__name__)
app.config.from_object(Config)

CORS(app)

mysql.init_app(app)
create_tables(app)

app.register_blueprint(auth_bp, url_prefix="/api")
app.register_blueprint(post_bp, url_prefix="/api")
app.register_blueprint(user_bp, url_prefix="/api")

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
