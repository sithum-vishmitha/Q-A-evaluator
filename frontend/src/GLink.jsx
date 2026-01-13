import React, { createContext, useContext, useMemo, useEffect, useState } from 'react';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import useMediaQuery from '@mui/material/useMediaQuery';

const GLink = createContext();


export const GlinkSelection = ({ children }) => {

  const [glink, setglink] = useState('')

  

 



  return (
    <GLink.Provider value={{glink, setglink}}>
     {children}
    </GLink.Provider>
  );
};

export const useGlink = () => useContext(GLink);
