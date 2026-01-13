import React, { createContext, useContext, useMemo, useEffect, useState } from 'react';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import useMediaQuery from '@mui/material/useMediaQuery';

const CQContext = createContext();


export const Cqquestions = ({ children }) => {

  const [cmq, setcmq] = useState([])

  

 



  return (
    <CQContext.Provider value={{ cmq, setcmq }}>
     {children}
    </CQContext.Provider>
  );
};

export const useCqquestions = () => useContext(CQContext);
