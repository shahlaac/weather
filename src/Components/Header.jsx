import React from 'react'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import { TiWeatherCloudy } from "react-icons/ti";
import { BsFillCloudsFill } from "react-icons/bs";


function Header() {
  return (
    <div>
         <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" sx={{ backgroundColor: 'rgb(28, 62, 116)' }}>
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
          >
            <MenuIcon/>
          </IconButton>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
           WeatherCast<BsFillCloudsFill />
          </Typography>
          
        </Toolbar>
      </AppBar>
    </Box>
      
    </div>
  )
}

export default Header
