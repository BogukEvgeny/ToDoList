import React, { useState, useRef, useEffect } from "react";

import styles from "./index.module.scss";

import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { Checkbox } from "@mui/material";

interface InputTaskProps {
  id: string;
  title: string;
  onDone: (id: string) => void;
  onEdited: (id: string, title: string) => void;
  onRemoved: (id: string) => void;
}

export const InputTask: React.FC<InputTaskProps> = ({
  id,
  title,
  onDone,
  onEdited,
  onRemoved,
}) => {
  const [checked, setChecked] = useState(false);
  const [isEditMode, setEditMode] = useState(false);
  const [value, setValue] = useState(title);
  const editTitleInpuRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditMode) {
      editTitleInpuRef?.current?.focus();
    }
  }, [isEditMode]);

  return (
    <div className={styles.InputTask}>
      <label className={styles.InputTaskLabel}>
        <Checkbox
          checked={checked}
          disabled={isEditMode}
          className={styles.InputTaskCheckbox}
          onChange={(e) => {
            setChecked(e.target.checked);
            if (e.target.checked) {
              onDone(title);
            }
          }}
        />

        {isEditMode ? (
          <input
            value={value}
            ref={editTitleInpuRef}
            onChange={(e) => {
              setValue(e.target.value);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                onEdited(id, value);
                setEditMode(false);
              }
            }}
            className={styles.InputTaskEditTitle}
          />
        ) : (
          <h3
            className={styles.InputTaskTitle}
            onDoubleClick={() => {
              onEdited(id, value);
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
          onClick={() => {
            onEdited(id, value);
            setEditMode(false);
          }}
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
