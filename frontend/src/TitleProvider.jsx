import React, { createContext, useContext, useMemo, useEffect, useState } from 'react';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import useMediaQuery from '@mui/material/useMediaQuery';

const TitleProviderContext = createContext();

export const TitleProvider = ({ children }) => {

  const [Titles, setTitles] = useState([])

  

 



  return (
    <TitleProviderContext.Provider value={{ Titles, setTitles }}>
     {children}
    </TitleProviderContext.Provider>
  );
};

export const useTitltes = () => useContext(TitleProviderContext);
