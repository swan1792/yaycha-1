import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import AddIcon from '@mui/icons-material/Add';
import LightModeIcon from '@mui/icons-material/LightMode';
import { useApp } from '../ThemedApp';


import { DarkMode as DarkModeIcon, } from "@mui/icons-material";


export default function Header() {

    const { setShowDrawer ,showForm, setShowForm, mode, setMode } = useApp();

    return (
        <Box sx={{ flexGrow: 1, bgcolor: "banner" }}>
            <AppBar position="static">
                <Toolbar>
                    <IconButton
                        size="large"
                        edge="start"
                        color="inherit"
                        aria-label="menu"
                        sx={{ mr: 2 }}
                        onClick={()=>setShowDrawer(!showForm)}
                    >
                        <MenuIcon/>
                    </IconButton>
                    <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                        Yaycha
                    </Typography>

                    <Box>
                        <IconButton
                            color="inherit"
                            onClick={() => setShowForm(!showForm)}>
                            <AddIcon />
                        </IconButton>
                        <IconButton color="inherit"
                            edge="end">
                            {
                                mode === "dark" ? (
                                    <IconButton
                                        color="inherit"
                                        edge="end"
                                        onClick={() => setMode("light")}
                                    >
                                        <LightModeIcon />
                                    </IconButton>
                                ) : (
                                    <IconButton
                                        color="inherit"
                                        edge="end"
                                        onClick={() => setMode("dark")}>
                                        <DarkModeIcon />
                                    </IconButton>
                                )
                            }
                        </IconButton>
                    </Box>
                </Toolbar>
            </AppBar>
        </Box>
    );
}
