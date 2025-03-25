import { useState, useEffect } from 'react';
import {
    Container,
    Typography,
    TextField,
    Button,
    Stack,
    List,
    ListItem,
    ListItemText,
    Paper,
    IconButton,
    Checkbox
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';

// Home page with a form to create a new task
export default function Home() {
    const [input, setInput] = useState('');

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
                />
                <Button variant="contained" onClick={addTodo}>Add</Button>
            </Stack>

            {/* Display list of todos */}
            <Paper sx={{ mt: 3 }}>
                <List>
                    {todos.map((todo) => (
                        <ListItem
                            key={todo.id}
                            secondaryAction={
                                <IconButton edge="end" onClick={() => deleteTodo(todo.id)}>
                                    <DeleteIcon />
                                </IconButton>
                            }
                        >
                            <Checkbox
                                checked={todo.completed}
                                onClick={() => toggleTodo(todo.id)}
                            />
                            <ListItemText
                                primary={todo.text}
                                sx={{ textDecoration: todo.completed ? 'line-through' : 'none' }}
                            />
                        </ListItem>
                    ))}
                </List>
            </Paper>
        </Container>
    );
}
