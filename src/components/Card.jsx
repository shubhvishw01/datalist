import React, { useContext } from "react";
import { PostsContext } from "../context/PostsContext";

export default function Card({ post }) {
  const { removePost, viewType } = useContext(PostsContext);
  return (
    <article className={viewType === "grid" ? "card" : "card card-list"}>
      <button
        className="remove"
        title="Remove"
        onClick={() => removePost(post.id)}
      >
        ✕
      </button>
      <h3>{post.title}</h3>
      <p>{post.body}</p>
    </article>
  );
}
