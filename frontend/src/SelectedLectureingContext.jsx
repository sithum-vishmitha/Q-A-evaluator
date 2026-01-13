import React, { createContext, useContext, useMemo, useEffect, useState } from 'react';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import useMediaQuery from '@mui/material/useMediaQuery';

const SelectedLectureingContext = createContext();


export const SelectedLectureing = ({ children }) => {

  const [selectedLecturing, setselectedLecturing] = useState('')

  

 



  return (
    <SelectedLectureingContext.Provider value={{ selectedLecturing, setselectedLecturing }}>
     {children}
    </SelectedLectureingContext.Provider>
  );
};

export const useSelectedLecturing = () => useContext(SelectedLectureingContext);
