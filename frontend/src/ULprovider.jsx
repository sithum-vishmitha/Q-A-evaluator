import React, { createContext, useContext, useMemo, useEffect, useState } from 'react';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import useMediaQuery from '@mui/material/useMediaQuery';

const ULprovider = createContext();

export const Ulprovder = ({ children }) => {

  const [ulpast, setulpast] = useState('')

  

 



  return (
    <ULprovider.Provider value={{ ulpast, setulpast }}>
     {children}
    </ULprovider.Provider>
  );
};

export const useLin = () => useContext(ULprovider);
