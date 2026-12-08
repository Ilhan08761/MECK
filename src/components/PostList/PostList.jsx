import React, { useState, useEffect } from "react";
import axios from "axios";
import Post from "../Post";
import styles from "./PostList.module.css";

const API_URL = "https://6b127deb346a7b14ea751c95.mockapi.io/posts";

const PostList = ({ refreshTrigger }) => {
  const [allPosts, setAllPosts] = useState([]);
  const [currentPosts, setCurrentPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await axios.get(API_URL);
      setAllPosts(response.data);
      setCurrentPosts(response.data.slice(0, 3));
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
  }, [refreshTrigger]);

  const loadMorePosts = () => {
    const nextPage = page + 1;
    const startIndex = currentPosts.length;
    const endIndex = startIndex + 10;
    setPage(nextPage);
    setCurrentPosts((prev) => [
      ...prev,
      ...allPosts.slice(startIndex, endIndex),
    ]);
  };

  const handleDelete = (id) => {
    axios
      .delete(`${API_URL}/${id}`)
      .then(() => {
        setAllPosts((prev) => prev.filter((post) => post.id !== id));
        setCurrentPosts((prev) => prev.filter((post) => post.id !== id));
      })
      .catch((err) => {
        setError("Ошибка при удалении поста");
        console.error(err);
      });
  };

  if (loading) {
    return (
      <section className={styles.section}>
        <h2 className={styles.heading}>Список постов</h2>
        <p className={styles.empty}>Загрузка постов...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className={styles.section}>
        <h2 className={styles.heading}>Список постов</h2>
        <p className={styles.empty}>{error}</p>
      </section>
    );
  }

  return (
    <section className={styles.section}>
      <h2 className={styles.heading}>Список постов</h2>

      <div className={styles.list}>
        {currentPosts.length > 0 ? (
          currentPosts.map((post) => (
            <Post key={post.id} post={post} onDelete={handleDelete} />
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
