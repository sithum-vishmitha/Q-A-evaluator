import React from "react";
import Switch from '@mui/material/Switch';
import { Box, Typography, TextField, Button } from "@mui/material";
import { DarkmodeProvider , useDarkMode } from "./DarkmodeProvider";
function SettingsPage() {
  const  [tgopen , settgopen] = React.useState(false);
  const { darkMode, setDarkMode } = useDarkMode();


  return (
    <Box sx={{ padding: 4, maxWidth: 600, margin: '0 auto' }}>

      <Typography variant="h4" gutterBottom>
        Account Settings
      </Typography>

      <Typography variant="subtitle1" gutterBottom>
        Update your profile information:
      </Typography>

     
      <TextField
        fullWidth
        label="username"
        variant="outlined"
        sx={{ marginBottom: 2 }}
      />
      <TextField
        fullWidth
        label="Password"
        type="password"
        variant="outlined"
        sx={{ marginBottom: 4 }}
      />

      <Button variant="contained" color="primary">
        Save Changes
      </Button>

      <Box style={{display: 'flex', alignItems: 'center', marginTop: '20px' , justifyContent: 'space-between'}}>
        <Typography variant="subtitle1" gutterBottom>
          Toggle Dark Mode:
        </Typography>
         <Switch onChange={(e)=>setDarkMode(e.target.checked)}  checked={darkMode} />
      </Box>
  

    </Box>
  );
}

export default SettingsPage;
