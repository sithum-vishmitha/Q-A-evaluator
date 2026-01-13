import React, { createContext, useContext, useMemo, useEffect, useState } from 'react';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import useMediaQuery from '@mui/material/useMediaQuery';

const SeesionContextshuffle = createContext();


export const SeesionContextshufflesele = ({ children }) => {

  const [shufarr, setshufarr] = useState([])

  

 



  return (
    <SeesionContextshuffle.Provider value={{ shufarr, setshufarr}}>
     {children}
    </SeesionContextshuffle.Provider>
  );
};

export const useSeesionContextShuffke = () => useContext(SeesionContextshuffle);
