"use client";
import { useState } from "react";
import { Box, Menu, MenuItem } from "@mui/material";

const languages = [
    { code: "en", label: "English", flag: "/assets/images/eng.png" },
    { code: "ru", label: "Русский", flag: "/assets/images/rus.png" },
    { code: "ar", label: "العربية", flag: "/assets/images/arab.png" },
];

export default function LanguageSwitcher({ styles }) {
    const [anchorEl, setAnchorEl] = useState(null);
    const [selected, setSelected] = useState(languages[0]);

    const open = Boolean(anchorEl);

    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const handleSelect = (lang) => {
        setSelected(lang);
        handleClose();
    };

    return (
        <>
            {/* Trigger */}
            <Box className={styles.language} onClick={handleClick}>
                <Box className={styles.flag}>
                    <img src={selected.flag} alt={selected.code} />
                </Box>
                <span>{selected.code}</span>
            </Box>

            {/* Dropdown */}
            <Menu
                id="basic-menu"
                anchorEl={anchorEl}
                open={open}
                disableScrollLock
                onClose={handleClose}
                slotProps={{
                    list: {
                        'aria-labelledby': 'basic-button',
                    },
                }}
            >
                {languages.map((lang) => (
                    <MenuItem key={lang.code} onClick={() => handleSelect(lang)}>
                        <img
                            src={lang.flag}
                            alt={lang.code}
                            style={{ width: 20, marginRight: 8 }}
                        />
                        {lang.label}
                    </MenuItem>
                ))}
            </Menu>
        </>
    );
}