import React from "react";
import styles from "./Post.module.css";

const Post = ({ post, onDelete }) => {
  return (
    <article className={styles.card}>
      <div className={styles.userBlock}>
        <div className={styles.avatar}>👤</div>
        <span className={styles.userLabel}>User logo</span>
      </div>

      <div className={styles.content}>
        <h3 className={styles.title}>{post.title}</h3>
        <p className={styles.text}>{post.text}</p>
      </div>

      <div className={styles.actions}>
        <span className={styles.postId}>id {post.id}</span>
        <button
          type="button"
          className={styles.deleteBtn}
          onClick={() => onDelete(post.id)}
        >
          Удалить
        </button>
      </div>
    </article>
  );
};

export default Post;
