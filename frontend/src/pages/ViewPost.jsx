import { useEffect, useState } from "react";
import axiosClient from "../api/axiosClient";
import { useParams } from "react-router-dom";

export default function ViewPost() {
  const { id } = useParams();
  const [post, setPost] = useState(null);

  useEffect(() => {
    axiosClient.get(`/posts/${id}`).then((res) => {
      setPost(res.data);
    });
  }, [id]);

  if (!post) return <p className="text-center mt-5">Loading...</p>;

  return (
    <div className="article-container">
      <h1 className="article-title">{post.title}</h1>
      <p className="article-meta">By {post.author}</p>

      <hr />

      <p>{post.content}</p>
    </div>
  );
}
