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

const LOCAL_STORAGE_KEY = 'next-todos'; // ✅ Mets-le ici, tout en haut

type Todo = {
    id: number;
    text: string;
    completed: boolean;
};

export default function Home() {
    const [input, setInput] = useState('');
    const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');
    const [todos, setTodos] = useState<Todo[]>([]);
    const [hydrated, setHydrated] = useState(false);

    // Load todos from localStorage
    useEffect(() => {
        if (typeof window === 'undefined') return;

        try {
            const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
            if (saved) {
                const parsed = JSON.parse(saved);
                if (Array.isArray(parsed)) {
                    setTodos(parsed);
                }
            }
        } catch (e) {
            console.error('Erreur de lecture du localStorage :', e);
        }

        setHydrated(true);
    }, []);

    // Save todos to localStorage on change
    useEffect(() => {
        if (typeof window === 'undefined') return;
        if (!hydrated) return;
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(todos));
    }, [todos]);


    // Actions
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

    // Prevent render before hydration
    if (!hydrated) return null;

    return (
        <Container maxWidth="sm" sx={{ mt: 5 }}>
            <Card
                sx={{
                    p: 4,
                    boxShadow: 8,
                    borderRadius: 4,
                    border: '2px solid',
                    borderColor: 'primary.main',
                    backgroundColor: 'background.paper',
                    transition: 'all 0.3s ease-in-out',
                }}
            >
                <Stack spacing={3}>
                    <Typography variant="h4" align="center">
                        Todo App
                    </Typography>

                    {/* Form */}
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

                    {/* Filters */}
                    <Stack direction="row" spacing={1} justifyContent="center" mb={2}>
                        <Button
                            variant={filter === 'all' ? 'contained' : 'outlined'}
                            color="primary"
                            onClick={() => setFilter('all')}
                        >
                            All
                        </Button>
                        <Button
                            variant={filter === 'active' ? 'contained' : 'outlined'}
                            color="info"
                            onClick={() => setFilter('active')}
                        >
                            Active
                        </Button>
                        <Button
                            variant={filter === 'completed' ? 'contained' : 'outlined'}
                            color="success"
                            onClick={() => setFilter('completed')}
                        >
                            Completed
                        </Button>
                    </Stack>

                    {/* Display todos */}
                    <Stack spacing={2}>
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
                </Stack>
            </Card>
        </Container>
    );
}
