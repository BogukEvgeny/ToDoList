import React, { useEffect, useMemo } from "react";
import { useAppSelector, useAppDispatch } from "../../data/hooks/redux";
import {
  fetchTasks,
  createTaskAsync,
  updateTaskAsync,
  toggleTaskCompletedAsync,
  removeTaskAsync,
  setFilter,
  clearError,
  type FilterType,
} from "../../data/stores/toDoSlice";
import { InputPlus } from "../componets/InputPlus";
import { InputTask } from "../componets/InputTask";
import { TaskFilters } from "../componets/TaskFilters";

import styles from "./index.module.scss";

export const App: React.FC = () => {
  const { tasks, loading, error, filter } = useAppSelector((state) => state.todo);
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  const filteredTasks = useMemo(() => {
    switch (filter) {
      case 'active':
        return tasks.filter(task => !task.completed);
      case 'completed':
        return tasks.filter(task => task.completed);
      default:
        return tasks;
    }
  }, [tasks, filter]);

  const tasksCount = useMemo(() => ({
    all: tasks.length,
    active: tasks.filter(task => !task.completed).length,
    completed: tasks.filter(task => task.completed).length,
  }), [tasks]);

  const handleCreateTask = (title: string) => {
    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      return;
    }
    dispatch(createTaskAsync(trimmedTitle));
  };

  const handleUpdateTask = (id: string, title: string) => {
    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      return;
    }
    dispatch(updateTaskAsync({ id, title: trimmedTitle }));
  };

  const handleToggleCompleted = (id: string, completed: boolean) => {
    dispatch(toggleTaskCompletedAsync({ id, completed }));
  };

  const handleRemoveTask = (id: string) => {
    dispatch(removeTaskAsync(id));
  };

  const handleFilterChange = (newFilter: FilterType) => {
    dispatch(setFilter(newFilter));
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
          onAdd={handleCreateTask}
        />
      </section>

      {tasks.length > 0 && (
        <section className={styles.articleSection}>
          <TaskFilters
            currentFilter={filter}
            onFilterChange={handleFilterChange}
            tasksCount={tasksCount}
          />
        </section>
      )}

      <section className={styles.articleSection}>
        {!tasks.length && (
          <p className={styles.articleText}>You don't have any tasks yet.</p>
        )}
        {tasks.length > 0 && !filteredTasks.length && (
          <p className={styles.articleText}>
            No {filter === 'all' ? '' : filter} tasks found.
          </p>
        )}
        {filteredTasks.map((task) => (
          <InputTask
            key={task.id}
            id={task.id}
            title={task.title}
            completed={task.completed || false}
            onCompleted={handleToggleCompleted}
            onEdited={handleUpdateTask}
            onRemoved={handleRemoveTask}
          />
        ))}
      </section>
    </article>
  );
};