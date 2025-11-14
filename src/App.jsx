import React, { useContext } from "react";
import { PostsContext } from "./context/PostsContext";
import Card from "./components/Card";
import Pagination from "./components/Pagination";
import FeedbackModal from "./components/FeedbackModal";

export default function App() {
  const { loading, visiblePosts, viewType, toggleView, openFeedback } =
    useContext(PostsContext);

  if (loading) {
    return (
      <div className="center">
        <h2>Loading...</h2>
      </div>
    );
  }

  return (
    <div className="layout">
      {/* LEFT SIDEBAR */}
      <aside className="sidebar">
        <h1 className="logo">Data Gallery</h1>
        <div>
          <button onClick={toggleView} className="side-btn">
            Toggle View
          </button>
        </div>
        <div>
          <h2>Have a feedback?</h2>
          <button onClick={openFeedback} className="side-btn primary">
            We’re Listening
          </button>
        </div>
      </aside>

      {/* RIGHT CONTENT */}
      <main className="content">
        <div className={viewType === "grid" ? "cards grid" : "cards list"}>
          {visiblePosts.map((p) => (
            <Card key={p.id} post={p} />
          ))}
        </div>

        <Pagination />
      </main>

      <FeedbackModal />
    </div>
  );
}
