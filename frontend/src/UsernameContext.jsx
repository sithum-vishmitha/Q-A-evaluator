import React, { createContext, useContext, useMemo, useEffect, useState } from 'react';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import useMediaQuery from '@mui/material/useMediaQuery';

const UsernameContext = createContext();


export const UsernameSlection = ({ children }) => {

  const [username, setusername] = useState('')

  

 



  return (
    <UsernameContext.Provider value={{ username, setusername }}>
     {children}
    </UsernameContext.Provider>
  );
};

export const useUername = () => useContext(UsernameContext);
