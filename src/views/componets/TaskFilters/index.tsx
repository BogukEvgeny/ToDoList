import React from "react";
import { Button, ButtonGroup, Chip } from "@mui/material";
import type { FilterType } from "../../../data/stores/toDoSlice";

import styles from "./index.module.scss";

interface TaskFiltersProps {
  currentFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  tasksCount: {
    all: number;
    active: number;
    completed: number;
  };
}

export const TaskFilters: React.FC<TaskFiltersProps> = ({
  currentFilter,
  onFilterChange,
  tasksCount,
}) => {
  const filters: { key: FilterType; label: string; count: number }[] = [
    { key: 'all', label: 'All', count: tasksCount.all },
    { key: 'active', label: 'Active', count: tasksCount.active },
    { key: 'completed', label: 'Completed', count: tasksCount.completed },
  ];

  return (
    <div className={styles.taskFilters || 'task-filters'}>
      <ButtonGroup variant="outlined" aria-label="task filters">
        {filters.map(({ key, label, count }) => (
          <Button
            key={key}
            variant={currentFilter === key ? "contained" : "outlined"}
            onClick={() => onFilterChange(key)}
            className={styles.filterButton || 'filter-button'}
            data-filter={key}
          >
            {label}
            <Chip 
              label={count} 
              size="small" 
              color={currentFilter === key ? "default" : "primary"}
              style={{ 
                marginLeft: 8, 
                minWidth: 24, 
                height: 20,
                backgroundColor: currentFilter === key ? 'rgba(255,255,255,0.2)' : undefined
              }}
            />
          </Button>
        ))}
      </ButtonGroup>
    </div>
  );
};