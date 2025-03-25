'use client';

import { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  TextField,
  Button,
  Stack,
  Card,
  IconButton,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

// Home page with a form to create a new task
export default function Home() {
  const [input, setInput] = useState('');
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');

  type Todo = {
    id: number;
    text: string;
    completed: boolean;
  };

  const [todos, setTodos] = useState<Todo[]>([]);
  const LOCAL_STORAGE_KEY = 'next-todos';

  // Load todos from localStorage
  useEffect(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) setTodos(JSON.parse(saved));
  }, []);

  // Save todos to localStorage on change
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  // Add new task to the list if input is not empty
  const addTodo = () => {
    if (!input.trim()) return;
    const newTodo: Todo = {
      id: Date.now(),
      text: input.trim(),
      completed: false,
    };
    setTodos([newTodo, ...todos]);
    setInput('');
  };

  const toggleTodo = (id: number) => {
    setTodos(todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });


  return (
      <Container maxWidth="sm" sx={{ mt: 5 }}>
        <Typography variant="h4" align="center" gutterBottom>
          Todo App
        </Typography>

        {/* Form for task (field + button) */}
        <Stack direction="row" spacing={2}>
          <TextField
              fullWidth
              label="New Task"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  addTodo();
                }
              }}
          />

          <Button variant="contained" onClick={addTodo}>Add</Button>
        </Stack>
        <Stack direction="row" spacing={1} justifyContent="center" mb={2}>
          <Button
              variant={filter === 'all' ? 'contained' : 'outlined'}
              onClick={() => setFilter('all')}
          >
            All
          </Button>
          <Button
              variant={filter === 'active' ? 'contained' : 'outlined'}
              onClick={() => setFilter('active')}
          >
            Active
          </Button>
          <Button
              variant={filter === 'completed' ? 'contained' : 'outlined'}
              onClick={() => setFilter('completed')}
          >
            Completed
          </Button>
        </Stack>


        {/* Display list of todos */}
        <Stack spacing={2} mt={3}>
          {filteredTodos.map((todo) => (
              <Card key={todo.id} variant="outlined" sx={{ p: 2 }}>
                <Stack direction="row" alignItems="center" justifyContent="space-between">
                  <Stack direction="row" alignItems="center">
                    {todo.completed ? (
                        <CheckCircleIcon
                            onClick={() => toggleTodo(todo.id)}
                            sx={{ color: 'green', cursor: 'pointer', mr: 1 }}
                        />
                    ) : (
                        <RadioButtonUncheckedIcon
                            onClick={() => toggleTodo(todo.id)}
                            sx={{ color: 'grey.500', cursor: 'pointer', mr: 1 }}
                        />
                    )}
                    <Typography
                        variant="body1"
                        sx={{ textDecoration: todo.completed ? 'line-through' : 'none' }}
                    >
                      {todo.text}
                    </Typography>
                  </Stack>
                  <IconButton onClick={() => deleteTodo(todo.id)}>
                    <DeleteIcon />
                  </IconButton>
                </Stack>
              </Card>
          ))}
        </Stack>

      </Container>
  );
}
