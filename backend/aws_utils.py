import boto3
from config import Config

s3 = boto3.client("s3", region_name=Config.AWS_REGION)
sns = boto3.client("sns", region_name=Config.AWS_REGION)

def upload_profile_image(file, user_id):
    filename = f"user_{user_id}.png"

    s3.upload_fileobj(
        file,
        Config.S3_BUCKET,
        filename,
        ExtraArgs={"ACL": "public-read", "ContentType": file.content_type}
    )

    return f"https://{Config.S3_BUCKET}.s3.amazonaws.com/{filename}"

def notify_post_creation(username, title):
    if not Config.SNS_TOPIC_ARN:
        return

    message = f"Hi {username}, your new blog post '{title}' is now published!"

    sns.publish(
        TopicArn=Config.SNS_TOPIC_ARN,
        Subject="Your Blog Post is Live!",
        Message=message
    )

