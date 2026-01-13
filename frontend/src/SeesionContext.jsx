import React, { createContext, useContext, useMemo, useEffect, useState } from 'react';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import useMediaQuery from '@mui/material/useMediaQuery';

const SeesionContext = createContext();


export const SeesionContextsele = ({ children }) => {

  const [sessionsta, setsessionsta] = useState('continue')

  

 



  return (
    <SeesionContext.Provider value={{ sessionsta, setsessionsta }}>
     {children}
    </SeesionContext.Provider>
  );
};

export const useSeesionContext = () => useContext(SeesionContext);
