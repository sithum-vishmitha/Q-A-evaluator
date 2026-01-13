import React, { createContext, useContext, useMemo, useEffect, useState } from 'react';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import useMediaQuery from '@mui/material/useMediaQuery';

const Qtot = createContext();


export const QtotSelection = ({ children }) => {

  const [tot, settot] = useState(1)

  

 



  return (
    <Qtot.Provider value={{tot, settot}}>
     {children}
    </Qtot.Provider>
  );
};

export const useQtot = () => useContext(Qtot);
