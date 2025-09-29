import * as React from 'react';
import '../../App.css'
import { Link, useLocation } from "react-router-dom";
import { styled, useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import MuiDrawer from '@mui/material/Drawer';
import MuiAppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import List from '@mui/material/List';
import CssBaseline from '@mui/material/CssBaseline';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import HomeRoundedIcon from '@mui/icons-material/HomeRounded';
import GroupsRoundedIcon from '@mui/icons-material/GroupsRounded';
import MonetizationOnRoundedIcon from '@mui/icons-material/MonetizationOnRounded';
import ConstructionRoundedIcon from '@mui/icons-material/ConstructionRounded';
import EventAvailableRoundedIcon from '@mui/icons-material/EventAvailableRounded';
import EditNoteRoundedIcon from '@mui/icons-material/EditNoteRounded';
import DeckRoundedIcon from '@mui/icons-material/DeckRounded';
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';
import LocationCityIcon from '@mui/icons-material/LocationCity';

const drawerWidth = 240;

const openedMixin = (theme) => ({
  width: drawerWidth,
  transition: theme.transitions.create('width', {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen,
  }),
  overflowX: 'hidden',
});

const closedMixin = (theme) => ({
  transition: theme.transitions.create('width', {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  overflowX: 'hidden',
  width: `calc(${theme.spacing(7)} + 1px)`,
  [theme.breakpoints.up('sm')]: {
    width: `calc(${theme.spacing(8)} + 1px)`,
  },
});

const DrawerHeader = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-end',
  padding: theme.spacing(0, 1),
  // necessary for content to be below app bar
  ...theme.mixins.toolbar,
}));

const AppBar = styled(MuiAppBar, {
  shouldForwardProp: (prop) => prop !== 'open',
})(({ theme }) => ({
  zIndex: theme.zIndex.drawer + 1,
  transition: theme.transitions.create(['width', 'margin'], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  variants: [
    {
      props: ({ open }) => open,
      style: {
        marginLeft: drawerWidth,
        width: `calc(100% - ${drawerWidth}px)`,
        transition: theme.transitions.create(['width', 'margin'], {
          easing: theme.transitions.easing.sharp,
          duration: theme.transitions.duration.enteringScreen,
        }),
      },
    },
  ],
}));

const Drawer = styled(MuiDrawer, { shouldForwardProp: (prop) => prop !== 'open' })(
  ({ theme }) => ({
    width: drawerWidth,
    flexShrink: 0,
    whiteSpace: 'nowrap',
    boxSizing: 'border-box',
    variants: [
      {
        props: ({ open }) => open,
        style: {
          ...openedMixin(theme),
          '& .MuiDrawer-paper': openedMixin(theme),
        },
      },
      {
        props: ({ open }) => !open,
        style: {
          ...closedMixin(theme),
          '& .MuiDrawer-paper': closedMixin(theme),
        },
      },
    ],
  }),
);

export default function Navbar(props) {
  const { content } = props
  const theme = useTheme();
  const [open, setOpen] = React.useState(false);

  const location = useLocation();
  const path = location.pathname;

  const handleDrawerOpen = () => {
    setOpen(true);
  };

  const handleDrawerClose = () => {
    setOpen(false);
  };

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      <AppBar position="fixed" open={open}
        sx={{ backgroundColor: '#7e57c2' }}>
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            onClick={handleDrawerOpen}
            edge="start"
            sx={[
              {
                marginRight: 5,
              },
              open && { display: 'none' },
            ]}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" noWrap component="div">
            Condominio Smart
          </Typography>
        </Toolbar>
      </AppBar>
      <Drawer variant="permanent" open={open}>
        <DrawerHeader>
          <IconButton onClick={handleDrawerClose}>
            {theme.direction === 'rtl' ? <MenuIcon /> : <ChevronLeftIcon />}
          </IconButton>
        </DrawerHeader>
        <Divider />
        <List>
          <ListItem key={1} disablePadding sx={{ display: 'block' }}>
            <ListItemButton sx={[{ minHeight: 50, px: 2.5, },
            open ? { justifyContent: 'initial', } : { justifyContent: 'center', },
            ]}
              component={Link} to="/home" selected={"/home" === path}>
              <ListItemIcon sx={[{ minWidth: 0, justifyContent: 'center', },
              open ? { mr: 3, } : { mr: 'auto', },
              ]} >
                <HomeRoundedIcon />
              </ListItemIcon>
              <ListItemText primary={"Home"} sx={[open ? { opacity: 1, } : { opacity: 0, },]} />
            </ListItemButton>
          </ListItem>
        </List>

        <List>
          <ListItem key={2} disablePadding sx={{ display: 'block' }}>
            <ListItemButton sx={[{ minHeight: 50, px: 2.5, },
            open ? { justifyContent: 'initial', } : { justifyContent: 'center', },
            ]}
              component={Link} to="/residentes" selected={"/residentes" === path}>
              <ListItemIcon sx={[{ minWidth: 0, justifyContent: 'center', },
              open ? { mr: 3, } : { mr: 'auto', },
              ]} >
                <GroupsRoundedIcon/>
              </ListItemIcon>
              <ListItemText primary={"Residentes"} sx={[open ? { opacity: 1, } : { opacity: 0, },]} />
            </ListItemButton>
          </ListItem>
        </List>

        <List>
          <ListItem key={3} disablePadding sx={{ display: 'block' }}>
            <ListItemButton sx={[{ minHeight: 50, px: 2.5, },
            open ? { justifyContent: 'initial', } : { justifyContent: 'center', },
            ]}
              component={Link} to="/apartaments" selected={"/apartaments" === path}>
              <ListItemIcon sx={[{ minWidth: 0, justifyContent: 'center'},
              open ? { mr: 3, } : { mr: 'auto', },
              ]} >
                <LocationCityIcon/>
              </ListItemIcon>
              <ListItemText primary={"Apartamentos"} sx={[open ? { opacity: 1, } : { opacity: 0, },]} />
            </ListItemButton>
          </ListItem>
        </List>

        <List>
          <ListItem key={4} disablePadding sx={{ display: 'block' }}>
            <ListItemButton sx={[{ minHeight: 50, px: 2.5, },
            open ? { justifyContent: 'initial', } : { justifyContent: 'center', },
            ]}
              component={Link} to="/pagos" selected={"/pagos" === path}>
              <ListItemIcon sx={[{ minWidth: 0, justifyContent: 'center', },
              open ? { mr: 3, } : { mr: 'auto', },
              ]} >
                <MonetizationOnRoundedIcon/>
              </ListItemIcon>
              <ListItemText primary={"Pagos"} sx={[open ? { opacity: 1, } : { opacity: 0, },]} />
            </ListItemButton>
          </ListItem>
        </List>

        <List>
          <ListItem key={5} disablePadding sx={{ display: 'block' }}>
            <ListItemButton sx={[{ minHeight: 50, px: 2.5, },
            open ? { justifyContent: 'initial', } : { justifyContent: 'center', },
            ]}
              component={Link} to="/home" selected={"/home" === path}>
              <ListItemIcon sx={[{ minWidth: 0, justifyContent: 'center', },
              open ? { mr: 3, } : { mr: 'auto', },
              ]} >
                <ConstructionRoundedIcon/>
              </ListItemIcon>
              <ListItemText primary={"Mantenimiento"} sx={[open ? { opacity: 1, } : { opacity: 0, },]} />
            </ListItemButton>
          </ListItem>
        </List>

        <List>
          <ListItem key={6} disablePadding sx={{ display: 'block' }}>
            <ListItemButton sx={[{ minHeight: 50, px: 2.5, },
            open ? { justifyContent: 'initial', } : { justifyContent: 'center', },
            ]}
              component={Link} to="/home" selected={"/home" === path}>
              <ListItemIcon sx={[{ minWidth: 0, justifyContent: 'center', },
              open ? { mr: 3, } : { mr: 'auto', },
              ]} >
                <EditNoteRoundedIcon/>
              </ListItemIcon>
              <ListItemText primary={"Reportes"} sx={[open ? { opacity: 1, } : { opacity: 0, },]} />
            </ListItemButton>
          </ListItem>
        </List>

        <List>
          <ListItem key={6} disablePadding sx={{ display: 'block' }}>
            <ListItemButton sx={[{ minHeight: 50, px: 2.5, },
            open ? { justifyContent: 'initial', } : { justifyContent: 'center', },
            ]}
              component={Link} to="/" selected={"/" === path}>
              <ListItemIcon sx={[{ minWidth: 0, justifyContent: 'center', },
              open ? { mr: 3, } : { mr: 'auto', },
              ]} >
                <LogoutRoundedIcon/>
              </ListItemIcon>
              <ListItemText primary={"Salir"} sx={[open ? { opacity: 1, } : { opacity: 0, },]} />
            </ListItemButton>
          </ListItem>
        </List>

      </Drawer>
      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        {/* <DrawerHeader /> */}
        <Toolbar />
        {content}
      </Box>
    </Box>
  );
}

