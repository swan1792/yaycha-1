import {
    Box,
    Typography,
    List,
    ListItem,
    Avatar,
    ListItemText,
    ListItemAvatar,
} from "@mui/material";

export default function UserList({ title }) {
    return (
        <Box>
            <Typography variant="h4" sx={{ mb:3 }}>
                {title}
            </Typography>
            <List>
                <ListItem>
                    <ListItemAvatar>
                        <Avatar/>
                        <ListItemText
                        primary="Alice @alice"
                        secondary="Alice's profile bio"
                        />
                    </ListItemAvatar>
                </ListItem>
            </List>
        </Box>
        
    )
}