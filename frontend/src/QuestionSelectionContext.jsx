import React, { createContext, useContext, useMemo, useEffect, useState } from 'react';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import useMediaQuery from '@mui/material/useMediaQuery';

const QuestionSelectionContext = createContext();


export const QuestionSelection = ({ children }) => {

  const [queno, setqueno] = useState(1)

  

 



  return (
    <QuestionSelectionContext.Provider value={{ queno, setqueno }}>
     {children}
    </QuestionSelectionContext.Provider>
  );
};

export const useQue = () => useContext(QuestionSelectionContext);
