import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { generateId } from "../generateId";
import axios from "axios";

interface Task {
  id: string;
  title: string;
  completed?: boolean;
}

export type FilterType = 'all' | 'active' | 'completed';

interface ToDoState {
  tasks: Task[];
  loading: boolean;
  error: string | null;
  filter: FilterType;
}

const initialState: ToDoState = {
  tasks: [],
  loading: false,
  error: null,
  filter: 'all',
};

export const fetchTasks = createAsyncThunk(
  "todo/fetchTasks",
  async (_, { rejectWithValue }) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const response = await axios.get(
        "http://localhost:3000/todos"
      );

      const formattedTasks = response.data
        .slice(0, 10)
        .map(
          (todo: {
            id: number;
            title: string;
            completed: boolean;
          }) => ({
            id: todo.id.toString(),
            title: todo.title,
            completed: todo.completed,
          })
        );

      return formattedTasks;
    } catch (error) {
      if (error instanceof Error) {
        return rejectWithValue(`Loading error: ${error.message}`);
      }
      return rejectWithValue("Unknow loading error");
    }
  }
);

export const createTaskAsync = createAsyncThunk(
  "todo/createTask",
  async (title: string, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        "http://localhost:3000/todos",
        {
          title,
          completed: false,
          userId: 1,
        }
      );

      return {
        id: response.data.id.toString(),
        title: response.data.title,
        completed: response.data.completed,
        createdAt: new Date().toISOString(),
      };
    } catch (error) {
      if (error instanceof Error) {
        return rejectWithValue(`Error create ${error.message}`);
      }
      return rejectWithValue("Unknow create error");
    }
  }
);

export const updateTaskAsync = createAsyncThunk(
  "todo/updateTask",
  async ({ id, title }: { id: string; title: string }, { rejectWithValue }) => {
    try {
      const response = await axios.put(
        `http://localhost:3000/todos/${id}`,
        {
          id: parseInt(id),
          title,
          completed: false,
          userId: 1,
        }
      );

      return {
        id: response.data.id.toString(),
        title: response.data.title,
      };
    } catch (error) {
      if (error instanceof Error) {
        return rejectWithValue(`Update error: ${error.message}`);
      }
      return rejectWithValue("Unknow updating error");
    }
  }
);

export const toggleTaskCompletedAsync = createAsyncThunk(
  "todo/toggleTaskCompleted",
  async ({ id, completed }: { id: string; completed: boolean }, { rejectWithValue, getState }) => {
    try {
      const state = getState() as { todo: ToDoState };
      const task = state.todo.tasks.find(t => t.id === id);
      
      if (!task) {
        return rejectWithValue("Task not found");
      }

      const response = await axios.put(
        `http://localhost:3000/todos/${id}`,
        {
          id: parseInt(id),
          title: task.title,
          completed,
          userId: 1,
        }
      );

      return {
        id: response.data.id.toString(),
        completed: response.data.completed,
      };
    } catch (error) {
      if (error instanceof Error) {
        return rejectWithValue(`Toggle error: ${error.message}`);
      }
      return rejectWithValue("Unknown toggle error");
    }
  }
);

export const removeTaskAsync = createAsyncThunk(
  "todo/removeTask",
  async (id: string, { rejectWithValue }) => {
    try {
      await axios.delete(`http://localhost:3000/todos/${id}`);
      return id;
    } catch (error) {
      if (error instanceof Error) {
        return rejectWithValue(`Delete error: ${error.message}`);
      }
      return rejectWithValue("Unknow deleting error");
    }
  }
);

const toDoSlice = createSlice({
  name: "todo",
  initialState,
  reducers: {
    setTasks: (state, action: PayloadAction<Task[]>) => {
      state.tasks = action.payload;
    },
    createTask: (state, action: PayloadAction<string>) => {
      const newTask: Task = {
        id: generateId(),
        title: action.payload,
      };
      state.tasks.push(newTask);
    },
    updateTask: (
      state,
      action: PayloadAction<{ id: string; title: string }>
    ) => {
      const { id, title } = action.payload;
      const task = state.tasks.find((task) => task.id === id);
      if (task) {
        task.title = title;
      }
    },
    toggleTaskCompleted: (
      state,
      action: PayloadAction<{ id: string; completed: boolean }>
    ) => {
      const { id, completed } = action.payload;
      const task = state.tasks.find((task) => task.id === id);
      if (task) {
        task.completed = completed;
      }
    },
    removeTask: (state, action: PayloadAction<string>) => {
      state.tasks = state.tasks.filter((task) => task.id !== action.payload);
    },
    setFilter: (state, action: PayloadAction<FilterType>) => {
      state.filter = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.loading = false;
        state.tasks = action.payload;
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });

    builder
      .addCase(createTaskAsync.pending, (state) => {
        state.error = null;
      })
      .addCase(createTaskAsync.fulfilled, (state, action) => {
        state.tasks.push(action.payload);
      })
      .addCase(createTaskAsync.rejected, (state, action) => {
        state.error = action.payload as string;
      });

    builder
      .addCase(updateTaskAsync.pending, (state) => {
        state.error = null;
      })
      .addCase(updateTaskAsync.fulfilled, (state, action) => {
        const { id, title } = action.payload;
        const task = state.tasks.find((task) => task.id === id);
        if (task) {
          task.title = title;
        }
      })
      .addCase(updateTaskAsync.rejected, (state, action) => {
        state.error = action.payload as string;
      });

    builder
      .addCase(toggleTaskCompletedAsync.pending, (state) => {
        state.error = null;
      })
      .addCase(toggleTaskCompletedAsync.fulfilled, (state, action) => {
        const { id, completed } = action.payload;
        const task = state.tasks.find((task) => task.id === id);
        if (task) {
          task.completed = completed;
        }
      })
      .addCase(toggleTaskCompletedAsync.rejected, (state, action) => {
        state.error = action.payload as string;
      });

    builder
      .addCase(removeTaskAsync.pending, (state) => {
        state.error = null;
      })
      .addCase(removeTaskAsync.fulfilled, (state, action) => {
        state.tasks = state.tasks.filter((task) => task.id !== action.payload);
      })
      .addCase(removeTaskAsync.rejected, (state, action) => {
        state.error = action.payload as string;
      });
  },
});

export const { createTask, updateTask, toggleTaskCompleted, removeTask, setTasks, setFilter, clearError } =
  toDoSlice.actions;
export default toDoSlice.reducer;