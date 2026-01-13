import React, { createContext, useContext, useMemo, useEffect, useState } from 'react';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import useMediaQuery from '@mui/material/useMediaQuery';

const DarkModeContext = createContext();

export const DarkmodeProvider = ({ children }) => {
  const prefersDarkMode = useMediaQuery('(prefers-color-scheme: light)');
  const [darkMode, setDarkMode] = useState(() => {
    const stored = localStorage.getItem('darkMode');
    return stored ? JSON.parse(stored) : prefersDarkMode;
  });

  

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
  }, [darkMode]);

  const theme = useMemo(() => {
    return createTheme({
      palette: {
        mode: darkMode ? 'dark' : 'light',
        ...(darkMode
          ? {
              background: {
                default: '#121212',
                paper: '#1e1e1e',
              },
              primary: {
                main: '#90caf9',
              },
              secondary: {
                main: '#f48fb1',
              },
            }
          : {
              background: {
                default: '#f5f5f5',
                paper: '#ffffff',
              },
              primary: {
                main: '#1976d2',
              },
              secondary: {
                main: '#9c27b0',
              },
            }),
      },
    
    });
  }, [darkMode]);

  return (
    <DarkModeContext.Provider value={{ darkMode, setDarkMode }}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </DarkModeContext.Provider>
  );
};

export const useDarkMode = () => useContext(DarkModeContext);
