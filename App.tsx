import { useEffect, useState } from "react";
import {
  Button,
  TextField,
  Checkbox,
  IconButton,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  Typography,
  Box,
  Paper,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

interface Todo {
  id: number;
  todo: string;
  completed: boolean;
  userId: number;
}

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTodo, setNewTodo] = useState("");

  // Fetch Todos
  useEffect(() => {
    fetch("https://dummyjson.com/todos?limit=10")
      .then((res) => res.json())
      .then((data) => setTodos(data.todos));
  }, []);

  // Add Todo
  const addTodo = async () => {
    if (!newTodo.trim()) return;

    const res = await fetch("https://dummyjson.com/todos/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        todo: newTodo,
        completed: false,
        userId: 1,
      }),
    });

    const data = await res.json();
    setTodos([data, ...todos]);
    setNewTodo("");
  };

  // Toggle Todo completed
  const toggleTodo = async (id: number, completed: boolean) => {
    await fetch(`https://dummyjson.com/todos/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: !completed }),
    });

    setTodos((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, completed: !completed } : t
      )
    );
  };

  // Delete Todo
  const deleteTodo = async (id: number) => {
    await fetch(`https://dummyjson.com/todos/${id}`, { method: "DELETE" });

    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <Box sx={{ maxWidth: 500, margin: "40px auto" }}>
      <Typography variant="h4" gutterBottom>
        Todo App
      </Typography>

      <Paper sx={{ padding: 2, display: "flex", gap: 1 }}>
        <TextField
          fullWidth
          label="Enter Todo"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
        />
        <Button variant="contained" onClick={addTodo}>
          Add
        </Button>
      </Paper>

      <List sx={{ marginTop: 2 }}>
        {todos.map((todo) => (
          <ListItem key={todo.id}>
            <Checkbox
              checked={todo.completed}
              onChange={() => toggleTodo(todo.id, todo.completed)}
            />

            <ListItemText
              primary={todo.todo}
              sx={{
                textDecoration: todo.completed ? "line-through" : "none",
                cursor: "pointer",
              }}
              onClick={() => toggleTodo(todo.id, todo.completed)}
            />

            <ListItemSecondaryAction>
              <IconButton onClick={() => deleteTodo(todo.id)}>
                <DeleteIcon color="error" />
              </IconButton>
            </ListItemSecondaryAction>
          </ListItem>
        ))}
      </List>
    </Box>
  );
}

export default App;
