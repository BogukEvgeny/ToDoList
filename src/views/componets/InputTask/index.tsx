import React, { useState, useRef, useEffect } from "react";

import styles from "./index.module.scss";

import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { Checkbox } from "@mui/material";

interface InputTaskProps {
  id: string;
  title: string;
  completed: boolean;
  onCompleted: (id: string, completed: boolean) => void;
  onEdited: (id: string, title: string) => void;
  onRemoved: (id: string) => void;
}

export const InputTask: React.FC<InputTaskProps> = ({
  id,
  title,
  completed,
  onCompleted,
  onEdited,
  onRemoved,
}) => {
  const [isEditMode, setEditMode] = useState(false);
  const [value, setValue] = useState(title);
  const [editError, setEditError] = useState("");
  const [isAnimating, setIsAnimating] = useState(false);
  const editTitleInpuRef = useRef<HTMLInputElement>(null);

  const validateEdit = (value: string): boolean => {
    const trimmedValue = value.trim();
    
    if (!trimmedValue) {
      setEditError("Task title cannot be empty");
      return false;
    }
    
    if (trimmedValue.length > 100) {
      setEditError("Task title is too long (max 100 characters)");
      return false;
    }
    
    setEditError("");
    return true;
  };

  const saveEdit = () => {
    if (validateEdit(value)) {
      onEdited(id, value.trim());
      setEditMode(false);
      setEditError("");
    }
  };

  const handleCompletedChange = (isChecked: boolean) => {
    setIsAnimating(true);
    setTimeout(() => {
      onCompleted(id, isChecked);
      setIsAnimating(false);
    }, 150);
  };

  useEffect(() => {
    if (isEditMode) {
      editTitleInpuRef?.current?.focus();
    }
  }, [isEditMode]);

  useEffect(() => {
    setValue(title);
  }, [title]);

  return (
    <div className={`${styles.InputTask} ${completed ? styles.completed : styles.active} ${isAnimating ? styles.animating : ''}`}>
      <label className={styles.InputTaskLabel}>
        <Checkbox
          checked={completed}
          disabled={isEditMode}
          className={styles.InputTaskCheckbox}
          onChange={(e) => {
            handleCompletedChange(e.target.checked);
          }}
        />

        {isEditMode ? (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <input
              value={value}
              ref={editTitleInpuRef}
              onChange={(e) => {
                setValue(e.target.value);
                if (editError && e.target.value.trim()) {
                  setEditError("");
                }
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  saveEdit();
                } else if (e.key === "Escape") {
                  setValue(title);
                  setEditMode(false);
                  setEditError("");
                }
              }}
              onBlur={() => {
                if (value.trim() && value.trim() !== title) {
                  validateEdit(value);
                }
              }}
              className={styles.InputTaskEditTitle}
              style={{
                border: editError ? '1px solid #f44336' : undefined,
                borderRadius: editError ? '4px' : undefined,
              }}
            />
            {editError && (
              <span style={{ 
                color: '#f44336', 
                fontSize: '0.75rem', 
                marginTop: '4px' 
              }}>
                {editError}
              </span>
            )}
          </div>
        ) : (
          <h3
            className={`${styles.InputTaskTitle} ${completed ? styles.completedTitle : styles.activeTitle}`}
            onDoubleClick={() => {
              setEditMode(true);
            }}
          >
            {title}
          </h3>
        )}
      </label>
      {isEditMode ? (
        <button
          aria-label="Save"
          className={styles.InputTaskEdit}
          onClick={saveEdit}
        >
          <EditIcon />
        </button>
      ) : (
        <button
          aria-label="Edit"
          className={styles.InputTaskEdit}
          onClick={() => {
            setEditMode(true);
          }}
        >
          <EditIcon />
        </button>
      )}

      <button
        aria-label="Remove"
        className={styles.InputTaskRemove}
        onClick={() => {
          if (confirm("Are you sure?")) {
            onRemoved(id);
          }
        }}
      >
        <DeleteIcon />
      </button>
    </div>
  );
};