import os

class Config:
    SECRET_KEY = os.getenv("SECRET_KEY", "supersecretkey")

    MYSQL_HOST = os.getenv("MYSQL_HOST", "db")
    MYSQL_USER = os.getenv("MYSQL_USER", "root")
    MYSQL_PASSWORD = os.getenv("MYSQL_PASSWORD", "root")
    MYSQL_DB = os.getenv("MYSQL_DB", "blogdb")

    JWT_SECRET = os.getenv("JWT_SECRET", "jwtsecretkey")
    JWT_ALGO = "HS256"

    S3_BUCKET = os.getenv("S3_BUCKET", "final-app-profile-images")
    AWS_REGION = os.getenv("AWS_REGION", "us-east-1")
    SNS_TOPIC_ARN = os.getenv("SNS_TOPIC_ARN")

    AWS_ACCESS_KEY_ID = os.getenv("AWS_ACCESS_KEY_ID")
    AWS_SECRET_ACCESS_KEY = os.getenv("AWS_SECRET_ACCESS_KEY")
