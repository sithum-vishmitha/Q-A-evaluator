import React, { createContext, useContext, useMemo, useEffect, useState } from 'react';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import useMediaQuery from '@mui/material/useMediaQuery';

const DQContext = createContext();


export const Dqquestions = ({ children }) => {

  const [drq, setdrq] = useState([])

  

 



  return (
    <DQContext.Provider value={{ drq, setdrq }}>
     {children}
    </DQContext.Provider>
  );
};

export const useDqquestions = () => useContext(DQContext);
