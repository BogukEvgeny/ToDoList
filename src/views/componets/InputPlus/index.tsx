import React, { useCallback, useState } from "react";

import styles from "./index.module.scss";

import AddIcon from "@mui/icons-material/Add";
import { Button, TextField } from "@mui/material";

interface InputPlusProps {
  onAdd: (title: string) => void;
}

export const InputPlus: React.FC<InputPlusProps> = ({ onAdd }) => {
  const [inputValue, setInputValue] = useState("");
  const [error, setError] = useState("");

  const validateInput = (value: string): boolean => {
    const trimmedValue = value.trim();
    
    if (!trimmedValue) {
      setError("Task title cannot be empty");
      return false;
    }
    
    if (trimmedValue.length > 100) {
      setError("Task title is too long (max 100 characters)");
      return false;
    }
    
    setError("");
    return true;
  };

  const addTask = useCallback(() => {
    if (validateInput(inputValue)) {
      onAdd(inputValue.trim());
      setInputValue("");
      setError("");
    }
  }, [inputValue, onAdd]);

  const handleInputChange = (value: string) => {
    setInputValue(value);
    if (error && value.trim()) {
      setError("");
    }
  };

  return (
    <div className={styles.InputPlus}>
      <TextField
        id="outlined-basic"
        type="text"
        label="Task"
        variant="outlined"
        className={styles.InputPlusText}
        value={inputValue}
        error={!!error}
        helperText={error}
        onChange={(e) => {
          handleInputChange(e.target.value);
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            addTask();
          }
        }}
        onBlur={() => {
          if (inputValue.trim()) {
            validateInput(inputValue);
          }
        }}
      />
      <Button
        variant="contained"
        onClick={addTask}
        aria-label="Add"
        className={styles.InputPlusButton}
        disabled={!inputValue.trim()}
      >
        <AddIcon />
      </Button>
    </div>
  );
};