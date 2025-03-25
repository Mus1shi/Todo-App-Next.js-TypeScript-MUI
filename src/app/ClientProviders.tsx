'use client';

import {
    ThemeProvider,
    CssBaseline,
    createTheme,
    PaletteMode,
    IconButton,
    Box,
} from '@mui/material';
import { useMemo, useState } from 'react';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';

export default function ClientProviders({ children }: { children: React.ReactNode }) {
    const [mode, setMode] = useState<PaletteMode>('light');

    const theme = useMemo(
        () =>
            createTheme({
                palette: {
                    mode,
                },
            }),
        [mode]
    );

    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            {/* Switch en haut à droite */}
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', p: 2 }}>
                <IconButton
                    onClick={() => setMode(mode === 'light' ? 'dark' : 'light')}
                    color="inherit"
                >
                    {mode === 'light' ? <Brightness4Icon /> : <Brightness7Icon />}
                </IconButton>
            </Box>
            {children}
        </ThemeProvider>
    );
}
