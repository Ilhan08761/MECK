import { useState } from "react";
import Header from "./components/Header.jsx";
import PostList from "./components/PostList/PostList.jsx";
import PostForm from "./components/PostForm.jsx";
import "./App.css";

function App() {
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handlePostCreated = () => {
    setRefreshTrigger((prev) => prev + 1);
  };

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#eef2ed" }}>
      <Header />
      <div className="stickyMask">
        <div className="stickyMaskLeft" />
        <div className="stickyMaskRight" />
      </div>
      <main
        style={{
          padding: "0 80px 40px",
          display: "flex",
          alignItems: "flex-start",
          gap: "60px",
        }}
      >
        <PostList refreshTrigger={refreshTrigger} />
        <PostForm onPostCreated={handlePostCreated} />
      </main>
    </div>
  );
}

export default App;
