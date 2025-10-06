import { useState, createContext, useContext, useMemo } from "react";
import { CssBaseline, Snackbar, ThemeProvider, createTheme } from "@mui/material";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "./App";
import AppDrawer from "./components/AppDrawer";
import { deepPurple, grey } from "@mui/material/colors";
import Template from "./Template";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import Comments from "./pages/Comments";
import Likes from "./pages/Likes";

const AppContext = createContext();

export function useApp() {
    return useContext(AppContext);
}

const router = createBrowserRouter([
    {
        path: "/",
        element: <Template/>,
        children: [
            {
                path: "/",
                element: <Home/>,
            },
            {
                path:"/login",
                element: <Login/>
            },
            {
                path:"/register",
                element: <Register/>
            },
            {
                path: "/profile/:id",
                element: <Profile/>,
            },
            {
                path: "/comments/:id",
                element: <Comments/>
            },
            {
                path: "/likes/:id",
                element: <Likes/>,
            }
        ]
    }
])

export default function ThemedApp() {
    const [showForm, setShowForm] = useState(false);
    const [mode, setMode] = useState("dark");
    const [showDrawer, setShowDrawer] = useState(false);
    const [globalMsg, setGlobalMsg] = useState(null);
    const [auth, setAuth] = useState(null);


    const theme = useMemo(() => {
        return createTheme({
            palette: {
                mode,
                primary: deepPurple,
                banner: mode === "dark" ? grey[800] : grey[200],
                text: {
                    fade: grey[500],
                }
            },
            // ✅ fixed: removed incorrect object nesting

        });
    }, [mode]); // ✅ added dependency array for performance optimization

    return (
        <ThemeProvider theme={theme}>
            <AppContext.Provider value={{
                showForm, setShowForm,
                mode, setMode,
                showDrawer, setShowDrawer,
                globalMsg, setGlobalMsg,
                auth, setAuth,
            }}>

                {/* <Snackbar 
                anchorOrigin={{
                    horizontal: "center",
                    vertical: "bottom",
                }}

                open={Boolean(globalMsg)}
                autoHideDuration={6000}
                onClose={() => setGlobalMsg(null)}
                message={globalMsg}
                ContentProps={{
                    sx: {color: "purple"}
                }}
                /> */}

                <RouterProvider router={router}/>
                <CssBaseline />
            </AppContext.Provider>
        </ThemeProvider>
    );
}
