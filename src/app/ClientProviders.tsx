'use client';

import {
    ThemeProvider,
    CssBaseline,
    createTheme,
    PaletteMode,
    IconButton,
} from '@mui/material';
import { useMemo, useState } from 'react';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';

const theme = createTheme({
    palette: {
        mode: 'dark',
    },
});

export default function ClientProviders({
                                            children,
                                        }: {
    children: React.ReactNode;
}) {
    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            {children}
        </ThemeProvider>
    );
}
