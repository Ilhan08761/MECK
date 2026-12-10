import React, { useState, useEffect } from "react";
import axios from "axios";
import Post from "../Post";
import styles from "./PostList.module.css";

const API_URL = "https://6b127deb346a7b14ea751c95.mockapi.io/posts";

const PostList = ({ newPost }) => {
  const [allPosts, setAllPosts] = useState([]);
  const [currentPosts, setCurrentPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      setError(null);
      const { data } = await axios.get(API_URL);
      setAllPosts(data);
      setCurrentPosts(data.slice(0, 3));
      setPage(1);
    } catch (err) {
      setError("Ошибка при загрузке постов");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  useEffect(() => {
    if (!newPost) return;
    setAllPosts((prev) => [newPost, ...prev]);
    setCurrentPosts((prev) => [newPost, ...prev]);
  }, [newPost]);

  const loadMorePosts = () => {
    const startIndex = currentPosts.length;
    setPage((prev) => prev + 1);
    setCurrentPosts((prev) => [
      ...prev,
      ...allPosts.slice(startIndex, startIndex + 10),
    ]);
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      const filterById = (list) => list.filter((post) => post.id !== id);
      setAllPosts(filterById);
      setCurrentPosts(filterById);
    } catch (err) {
      setError("Ошибка при удалении поста");
      console.error(err);
    }
  };

  if (loading) {
    return (
      <section className={styles.section}>
        <h2 className={styles.heading}>Список постов</h2>
        <p className={styles.loading}>Загрузка постов...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className={styles.section}>
        <h2 className={styles.heading}>Список постов</h2>
        <p className={styles.error}>{error}</p>
      </section>
    );
  }

  return (
    <section className={styles.section}>
      <h2 className={styles.heading}>Список постов</h2>

      <div className={styles.list}>
        {currentPosts.length > 0 ? (
          currentPosts.map((post) => (
            <Post
              key={post.id}
              id={post.id}
              title={post.title}
              content={post.text}
              onDelete={() => handleDelete(post.id)}
            />
          ))
        ) : (
          <p className={styles.empty}>Постов пока нет. Напишите первый!</p>
        )}
      </div>

      {currentPosts.length < allPosts.length && (
        <button
          type="button"
          className={styles.nextBtn}
          onClick={loadMorePosts}
        >
          Далее
        </button>
      )}
    </section>
  );
};

export default PostList;
