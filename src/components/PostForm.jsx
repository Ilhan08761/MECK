import React from "react";
import PropTypes from "prop-types";
import { useForm } from "react-hook-form";
import axios from "axios";
import styles from "./PostForm.module.css";

const API_URL = "https://6b127deb346a7b14ea751c95.mockapi.io/posts";

const PostForm = ({ onPostCreated }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm();

  const onSubmit = async ({ title, content }) => {
    try {
      const { data } = await axios.post(API_URL, { title, text: content });
      onPostCreated(data);
      reset();
    } catch (error) {
      console.error("Ошибка при отправке данных", error);
    }
  };

  return (
    <section className={styles.section}>
      <h1 className={styles.title}>Написать пост</h1>
      <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
        <div className={styles.formGroup}>
          <label htmlFor="title">Заголовок</label>
          <input
            type="text"
            id="title"
            placeholder="Введите заголовок..."
            {...register("title", { required: true })}
            className={styles.input}
          />
        </div>
        <div className={styles.formGroup}>
          <label htmlFor="content">Текст поста</label>
          <textarea
            id="content"
            placeholder="О чём вы думаете?"
            {...register("content", { required: true })}
            className={styles.textarea}
          />
        </div>
        <button type="submit" className={styles.button} disabled={isSubmitting}>
          {isSubmitting ? "Отправка..." : "Отправить"}
        </button>
      </form>
    </section>
  );
};

PostForm.propTypes = {
  onPostCreated: PropTypes.func.isRequired,
};

export default PostForm;
