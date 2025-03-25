import { useState } from 'react';
import {
    Container,
    Typography,
    TextField,
    Button,
    Stack,
    List,
    ListItem,
    ListItemText,
    Paper
} from '@mui/material';

// Home page with a form to create a new task
export default function Home() {
    const [input, setInput] = useState('');

    type Todo = {
        id: number;
        text: string;
        completed: boolean;
    };

    const [todos, setTodos] = useState<Todo[]>([]);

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
                        <ListItem key={todo.id}>
                            <ListItemText primary={todo.text} />
                        </ListItem>
                    ))}
                </List>
            </Paper>
        </Container>
    );
}
