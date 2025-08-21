import React, { useEffect } from "react";
import { useAppSelector, useAppDispatch } from "../../data/hooks/redux";
import {
  fetchTasks,
  createTaskAsync,
  updateTaskAsync,
  removeTaskAsync,
  clearError,
} from "../../data/stores/toDoSlice";
import { InputPlus } from "../componets/InputPlus";
import { InputTask } from "../componets/InputTask";

import styles from "./index.module.scss";

export const App: React.FC = () => {
  const { tasks, loading, error } = useAppSelector((state) => state.todo);
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  const handleCreateTask = (title: string) => {
    dispatch(createTaskAsync(title));
  };

  const handleUpdateTask = (id: string, title: string) => {
    dispatch(updateTaskAsync({ id, title }));
  };

  const handleRemoveTask = (id: string) => {
    dispatch(removeTaskAsync(id));
  };

  const handleRetry = () => {
    dispatch(clearError());
    dispatch(fetchTasks());
  };

  if (loading) {
    return <div className={styles.loadingMessage || "loading"}>Loading...</div>;
  }

  if (error) {
    return (
      <div className={styles.errorMessage || "error"}>
        <p>{error}</p>
        <button 
          onClick={handleRetry}
          className={styles.retryButton || "retry-button"}
        >
          Try again
        </button>
      </div>
    );
  }

  return (
    <article className={styles.article}>
      <h1 className={styles.articleTitle}>To Do List</h1>
      <section className={styles.articleSection}>
        <InputPlus
          onAdd={(title) => {
            if (title) {
              handleCreateTask(title);
            }
          }}
        />
      </section>
      <section className={styles.articleSection}>
        {!tasks.length && (
          <p className={styles.articleText}>You don't have tasks.</p>
        )}
        {tasks.map((task) => (
          <InputTask
            key={task.id}
            id={task.id}
            title={task.title}
            onDone={handleRemoveTask}
            onEdited={handleUpdateTask}
            onRemoved={handleRemoveTask}
          />
        ))}
      </section>
    </article>
  );
};