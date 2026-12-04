import Header from "./components/Header.jsx";
import PostForm from "./components/PostForm.jsx";
import "./App.css";

function App() {
  return (
    <div>
      <Header />
      <main
        style={{ padding: "40px", display: "flex", justifyContent: "flex-end" }}
      >
        <PostForm />
      </main>
    </div>
  );
}

export default App;
