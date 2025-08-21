import React, { useCallback, useState } from "react";

import styles from "./index.module.scss";

import AddIcon from "@mui/icons-material/Add";
import { Button, TextField } from "@mui/material";

interface InputPlusProps {
  onAdd: (title: string) => void;
}

export const InputPlus: React.FC<InputPlusProps> = ({ onAdd }) => {
  const [InputValue, setInputValue] = useState("");
  const addTask = useCallback(() => {
    onAdd(InputValue);
    setInputValue("");
  }, [InputValue, onAdd]);
  return (
    <div className={styles.InputPlus}>
      <TextField
        id="outlined-basic"
        type="text"
        label="Task"
        variant="outlined"
        className={styles.InputPlusText}
        value={InputValue}
        onChange={(e) => {
          setInputValue(e.target.value);
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            addTask();
          }
        }}
      />
      <Button
        variant="contained"
        onClick={addTask}
        aria-label="Add"
        className={styles.InputPlusButton}
      >
        <AddIcon />
      </Button>
    </div>
  );
};
