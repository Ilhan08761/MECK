import React from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import styles from "./PostForm.module.css";

const PostForm = () => {
  const { register, handleSubmit, reset } = useForm();

  const onSubmit = (data) => {
    const postData = {
      title: data.title,
      text: data.content,
    };

    axios
      .post("https://6b127deb346a7b14ea751c95.mockapi.io/posts", postData)
      .then((response) => {
        console.log("Данные успешно отправлены", response);
        reset(); // Сброс
      })
      .catch((error) => {
        console.error("Ошибка при отправке данных", error);
      });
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
            {...register("title", { required: true })}
            className={styles.input}
          />
        </div>
        <div className={styles.formGroup}>
          <label htmlFor="content">Текст поста</label>
          <textarea
            id="content"
            {...register("content", { required: true })}
            className={styles.textarea}
          ></textarea>
        </div>
        <button type="submit" className={styles.button}>
          Публикация
        </button>
      </form>
    </section>
  );
};

export default PostForm;
