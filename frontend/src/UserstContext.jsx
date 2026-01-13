import React, { createContext, useContext, useMemo, useEffect, useState } from 'react';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import useMediaQuery from '@mui/material/useMediaQuery';

const UserstContext = createContext();


export const UserstSlection = ({ children }) => {

  const [userst, setuserst] = useState('')


  

 



  return (
    <UserstContext.Provider value={{ userst, setuserst }}>
     {children}
    </UserstContext.Provider>
  );
};

export const useUerst = () => useContext(UserstContext);
