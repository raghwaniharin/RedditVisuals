import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    fetch("https://www.reddit.com/r/javascript/top.json?limit=10")
      .then((res) => res.json())
      .then((data) => {
        setPosts(data.data.children);
        setLoading(false);
      })
      .catch((err) => {
        setError("Failed to fetch data");
        setLoading(false);
      });
  }, []);

  return (
    <div className="App">
      <h1>Reddit Data Analyzer</h1>
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      <ul>
        {posts.map((post: any) => (
          <li key={post.data.id}>
            <a
              href={`https://reddit.com${post.data.permalink}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              {post.data.title}
            </a>
            <br />
            <small>Score: {post.data.score}</small>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
