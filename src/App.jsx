import React from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import InputBase from '@mui/material/InputBase';
import IconButton from '@mui/material/IconButton';

// Iconos de MUI
import SearchIcon from '@mui/icons-material/Search'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import LoginIcon from '@mui/icons-material/Login';

export default function App(){
  return (
    <AppBar 
    position="static"
    sx={{ 
        backgroundColor: '#b69999',
        color: '#090909',
        boxShadow: 'none'           
      }}>
        <Toolbar sx={{ justifyContent: 'space-between', gap: 2}}>

          {/*Logo1*/}
          <Typography variant='h6'sx={{fontWeight: 'bold'}}>
            Logo
          </Typography>

          {/*SearchBar*/}
          <Box sx={{ 
          display: 'flex', 
          alignItems: 'center', 
          backgroundColor: '#ffffff', 
          borderRadius: '20px', 
          px: 2, 
          py: 0.5,
          width: '35%'
        }}>
          <SearchIcon sx={{ color: 'gray', mr: 1 }} />
          <InputBase placeholder="Buscar productos..." fullWidth />

          {/*FreeShipping*/}

          <Box sx={{ textAlign: 'center'}}>
            <Typography variant='caption' sx={{fontWeight: 'bold', display: 'block'}}>
              Envío gratis
            </Typography>
          </Box>

          {/* 4. Iconos de Login y Carrito */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <IconButton color="inherit">
              <LoginIcon />
            </IconButton>
            <IconButton color="inherit">
              <ShoppingCartIcon />
            </IconButton>
          </Box>
        </Box>
        </Toolbar>
    </AppBar>
  )
}