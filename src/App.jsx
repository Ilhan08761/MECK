import { useState } from "react";
import Header from "./components/Header.jsx";
import PostList from "./components/PostList/PostList.jsx";
import PostForm from "./components/PostForm.jsx";
import "./App.css";

function App() {
  const [newPost, setNewPost] = useState(null);

  return (
    <div className="app">
      <Header />
      <main className="mainLayout">
        <PostList newPost={newPost} />
        <PostForm onPostCreated={setNewPost} />
      </main>
    </div>
  );
}

export default App;
