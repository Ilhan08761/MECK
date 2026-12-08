import React from "react";
import PropTypes from "prop-types";
import styles from "./Post.module.css";

const Post = ({ id, title, content, onDelete }) => {
  return (
    <article className={styles.card}>
      <div className={styles.userBlock}>
        <div className={styles.avatar}>👤</div>
        <span className={styles.userLabel}>User logo</span>
      </div>

      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.text}>{content}</p>
      </div>

      <div className={styles.actions}>
        <span className={styles.postId}>id {id}</span>
        <button type="button" className={styles.deleteBtn} onClick={onDelete}>
          Удалить
        </button>
      </div>
    </article>
  );
};

Post.propTypes = {
  id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  title: PropTypes.string.isRequired,
  content: PropTypes.string.isRequired,
  onDelete: PropTypes.func.isRequired,
};

export default Post;
