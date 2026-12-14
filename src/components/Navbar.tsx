'use client';
import { AppBar, Toolbar, Typography, Button, Stack, Container, Box, IconButton, useScrollTrigger, Drawer, List, ListItem, ListItemButton, ListItemText, Select, MenuItem } from '@mui/material';
import { m } from 'framer-motion';
import { useState } from 'react';
import { Menu, X, Globe } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import './styles/Navbar.css';

const UsFlag = ({ size = '1.2em' }: { size?: string }) => (
    <svg viewBox="0 0 640 480" width={size} height={size} style={{ borderRadius: 2, flexShrink: 0 }} aria-hidden="true">
        <path fill="#bd3d44" d="M0 0h640v480H0" />
        <path stroke="#fff" strokeWidth="37" d="M0 55.3h640M0 129h640M0 203h640M0 277h640M0 351h640M0 425h640" />
        <path fill="#192f5d" d="M0 0h364.8v258.5H0" />
    </svg>
);

const ArFlag = ({ size = '1.2em' }: { size?: string }) => (
    <svg viewBox="0 0 640 480" width={size} height={size} style={{ borderRadius: 2, flexShrink: 0 }} aria-hidden="true">
        <path fill="#74acdf" d="M0 0h640v480H0z" />
        <path fill="#fff" d="M0 160h640v160H0z" />
        <circle cx="320" cy="240" r="36" fill="#f6b40e" />
    </svg>
);



const NavButton = ({ name, href, index }: { name: string, href: string, index: number }) => (
    <m.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, delay: index * 0.04 }}
    >
        <Button
            href={href}
            className="nav-link"
        >
            {name}
        </Button>
    </m.div>
);

export default function Navbar() {
    const { language, setLanguage, t } = useLanguage();
    const [mobileOpen, setMobileOpen] = useState(false);

    const navItems = [
        { name: t.nav.home, href: '#' },
        { name: t.nav.skills, href: '#skills' },
        { name: t.nav.projects, href: '#projects' },
        { name: t.nav.contact, href: '#contact' },
    ];

    const trigger = useScrollTrigger({
        disableHysteresis: true,
        threshold: 50,
    });

    const handleDrawerToggle = () => {
        setMobileOpen(!mobileOpen);
    };

    const drawer = (
        <Box
            onClick={handleDrawerToggle}
            className="mobile-drawer-container"
        >
            <Box className="mobile-drawer-header">
                <Typography className="brand-text font-geist-pixel">
                    AGUSTÍN <span>SANTINELLI</span>
                </Typography>
                <IconButton className="close-drawer-btn" aria-label="Close navigation menu">
                    <X size={22} />
                </IconButton>
            </Box>
            <List className="mobile-drawer-list">
                {navItems.map((item) => (
                    <ListItem key={item.name} disablePadding>
                        <ListItemButton
                            className="mobile-nav-btn"
                            href={item.href}
                        >
                            <ListItemText primary={item.name} />
                        </ListItemButton>
                    </ListItem>
                ))}
            </List>
            <Box sx={{ px: 3, pt: 2, display: 'flex', gap: 2, flexDirection: 'column' }}>
                <Select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value as 'en' | 'es')}
                    className="language-selector-mobile"
                    size="small"
                    sx={{ bgcolor: 'rgba(255, 255, 255, 0.03)' }}
                >
                    <MenuItem value="en">
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <UsFlag size="1.5em" />
                            <span>English</span>
                        </Box>
                    </MenuItem>
                    <MenuItem value="es">
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <ArFlag size="1.5em" />
                            <span>Español</span>
                        </Box>
                    </MenuItem>
                </Select>
                <Button
                    variant="outlined"
                    fullWidth
                    className="btn-resume-mobile"
                    href={t.nav.resumeUrl}
                    download
                >
                    {t.nav.resume}
                </Button>
            </Box>
        </Box>
    );

    return (
        <>
            <AppBar
                position="fixed"
                className="navbar-appbar"
                sx={{
                    bgcolor: trigger ? 'rgba(2, 6, 23, 0.9)' : 'transparent',
                    backdropFilter: trigger ? 'blur(10px)' : 'none',
                    boxShadow: trigger ? '0 4px 30px rgba(0, 0, 0, 0.5)' : 'none',
                    borderBottom: trigger ? '1px solid rgba(255, 255, 255, 0.05)' : 'none'
                }}
            >
                <Container maxWidth="lg">
                    <Toolbar sx={{ justifyContent: 'space-between', py: trigger ? 1 : 2 }}>
                        <m.div
                            initial={{ opacity: 0, x: -16 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            <Typography
                                variant="h5"
                                component="a"
                                href="#"
                                className="brand-text font-geist-pixel"
                            >
                                AGUSTÍN  <span> SANTINELLI</span>
                            </Typography>
                        </m.div>

                        <Stack direction="row" spacing={1} sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center' }}>
                            {navItems.map((item, index) => (
                                <NavButton key={item.name} name={item.name} href={item.href} index={index} />
                            ))}

                            <Box className="language-selector">
                                <Globe size={16} style={{ color: 'var(--color-slate)', marginRight: 6 }} />
                                <Select
                                    value={language}
                                    onChange={(e) => setLanguage(e.target.value as 'en' | 'es')}
                                    size="small"
                                    className="language-select"
                                    sx={{
                                        color: 'var(--color-white)',
                                        '.MuiOutlinedInput-notchedOutline': { border: 'none' },
                                        '.MuiSvgIcon-root': { color: 'var(--color-blue-primary)' }
                                    }}
                                >
                                    <MenuItem value="en">
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                                            <UsFlag size="1.2em" />
                                            <span>EN</span>
                                        </Box>
                                    </MenuItem>
                                    <MenuItem value="es">
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                                            <ArFlag size="1.2em" />
                                            <span>ES</span>
                                        </Box>
                                    </MenuItem>
                                </Select>
                            </Box>

                            <m.div
                                initial={{ opacity: 0, scale: 0.92 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.25, delay: 0.16 }}
                            >
                                <Button
                                    variant="outlined"
                                    className="btn-resume"
                                    href={t.nav.resumeUrl}
                                    download
                                >
                                    {t.nav.resume}
                                </Button>
                            </m.div>
                        </Stack>

                        <IconButton
                            className="mobile-menu-btn"
                            sx={{ display: { xs: 'flex', md: 'none' } }}
                            onClick={handleDrawerToggle}
                            aria-label="Open navigation menu"
                        >
                            <Menu size={24} />
                        </IconButton>
                    </Toolbar>
                </Container>
            </AppBar>
            <Drawer
                variant="temporary"
                open={mobileOpen}
                onClose={handleDrawerToggle}
                anchor="right"
                ModalProps={{
                    keepMounted: true, // Better open performance on mobile.
                }}
                sx={{
                    display: { xs: 'block', md: 'none' },
                    '& .MuiDrawer-paper': {
                        boxSizing: 'border-box',
                        width: 280,
                        bgcolor: 'var(--color-black)',
                        backgroundImage: 'none',
                        borderLeft: '1px solid rgba(255, 255, 255, 0.05)'
                    },
                }}
            >
                {drawer}
            </Drawer>
        </>
    );
}
