"use client";
import { Box, Grid } from "@mui/system";
import styles from "../dashboard.module.scss";
import ListingTabs from "@/components/tabListings/listings";
import { TextField, InputAdornment } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { products } from "@/data/data";
import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import ProdCard from "@/components/prodCard/ProdCard";
import { useState } from "react";

function CustomTabPanel(props) {
    const { children, value, index, ...other } = props;

    return (
        <div
            role="tabpanel"
            hidden={value !== index}
            id={`simple-tabpanel-${index}`}
            aria-labelledby={`simple-tab-${index}`}
            {...other}
        >
            {value === index && <Box>{children}</Box>}
        </div>
    );
}

function a11yProps(index) {
    return {
        id: `simple-tab-${index}`,
        "aria-controls": `simple-tabpanel-${index}`,
    };
}


export default function MyListings() {
    const [value, setValue] = useState(0);

    const handleChange = (event, newValue) => {
        setValue(newValue);
    };

    const filteredProducts = (status) =>
        products.filter((item) => item.status === status);
    return (
        <Box className={styles.dashboard}>

            {/* Top */}
            <Box className={styles.top}>
                <span className={styles.summary}>
                    Manage your listings here
                </span>

                <Box className={styles.right}>
                    <TextField
                        placeholder="Search for listing..."
                        variant="outlined"
                        size="small"
                        fullWidth
                        sx={{
                            "& .MuiOutlinedInput-root": {
                                borderRadius: "12px",
                                backgroundColor: "#F5F5F5",
                                "& fieldset": {
                                    border: "none",
                                },
                                padding: "4px 6px",
                                fontFamily: "var(--flex)"
                            },
                        }}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchIcon sx={{ color: "#9ca3af" }} />
                                </InputAdornment>
                            ),
                        }}
                    />
                </Box>
            </Box>
            {/* Listings */}
            <Box>
                <Tabs
                    sx={{
                        "& .MuiTabs-indicator": {
                            display: "none",
                        },
                        minHeight: "unset",
                        paddingBottom: "12px",
                        borderBottom: "1px solid #2222221A",
                    }}
                    value={value}
                    onChange={handleChange}
                    aria-label="basic tabs example"
                >
                    <Tab
                        sx={{
                            "&.Mui-selected": {
                                background: "linear-gradient(270deg, #222222 0%, #363636 50.96%, #4D4D4D 100%)",
                                color: "white !important",
                            },
                            margin: "0 6px",
                            textTransform: "capitalize",
                            borderRadius: "35px",
                            padding: "8px 12px",
                            minHeight: "unset",
                            fontFamily: "var(--flex)",
                            fontWeight: "400",
                            border: "1px solid #2222220F",
                            background: "var(--bg)"
                        }}
                        className={styles.tab}
                        label="Active (4)"
                        {...a11yProps(0)}
                    />
                    <Tab
                        sx={{
                            "&.Mui-selected": {
                                background: "linear-gradient(270deg, #222222 0%, #363636 50.96%, #4D4D4D 100%)",
                                color: "white !important",
                            },
                            margin: "0 6px",
                            textTransform: "capitalize",
                            borderRadius: "35px",
                            padding: "8px 12px",
                            minHeight: "unset",
                            fontFamily: "var(--flex)",
                            fontWeight: "400",
                            border: "1px solid #2222220F",
                            background: "var(--bg)"
                        }}
                        className={styles.tab}
                        label="Pending (2)"
                        {...a11yProps(1)}
                    />
                    <Tab
                        sx={{
                            "&.Mui-selected": {
                                background: "linear-gradient(270deg, #222222 0%, #363636 50.96%, #4D4D4D 100%)",
                                color: "white !important",
                            },
                            margin: "0 6px",
                            textTransform: "capitalize",
                            borderRadius: "35px",
                            padding: "8px 12px",
                            minHeight: "unset",
                            fontFamily: "var(--flex)",
                            fontWeight: "400",
                            border: "1px solid #2222220F",
                            background: "var(--bg)"
                        }}
                        className={styles.tab}
                        label="Rejected (1)"
                        {...a11yProps(2)}
                    />
                    <Tab
                        sx={{
                            "&.Mui-selected": {
                                background: "linear-gradient(270deg, #222222 0%, #363636 50.96%, #4D4D4D 100%)",
                                color: "white !important",
                            },
                            margin: "0 6px",
                            textTransform: "capitalize",
                            borderRadius: "35px",
                            padding: "8px 12px",
                            minHeight: "unset",
                            fontFamily: "var(--flex)",
                            fontWeight: "400",
                            border: "1px solid #2222220F",
                            background: "var(--bg)"
                        }}
                        className={styles.tab}
                        label="Deactivated (2)"
                        {...a11yProps(3)}
                    />
                </Tabs>

                {/* Active Listings */}
                <CustomTabPanel value={value} index={0}>
                    <Grid container spacing={2} sx={{ paddingY: 2 }}>
                        {filteredProducts("active").map((item) => (
                            <ProdCard link={`/${item.title}`} gridSize={{ lg: 3, md: 4, sm: 6, xs: 12 }} key={item.id} item={item} />
                        ))}
                    </Grid>
                </CustomTabPanel>

                {/* Pending Listings */}
                <CustomTabPanel value={value} index={1}>
                    <Grid container spacing={2} sx={{ paddingY: 2 }}>
                        {filteredProducts("pending").map((item) => (
                            <ProdCard link={`/${item.title}`} gridSize={{ lg: 3, md: 4, sm: 6, xs: 12 }} key={item.id} item={item} />
                        ))}
                    </Grid>
                </CustomTabPanel>

                {/* Rejected Listings */}
                <CustomTabPanel value={value} index={2}>
                    <Grid container spacing={2} sx={{ paddingY: 2 }}>
                        {filteredProducts("rejected").map((item) => (
                            <ProdCard link={`/${item.title}`} gridSize={{ lg: 3, md: 4, sm: 6, xs: 12 }} key={item.id} item={item} />
                        ))}
                    </Grid>
                </CustomTabPanel>

                {/* Deactivated Listings */}
                <CustomTabPanel value={value} index={3}>
                    <Grid container spacing={2} sx={{ paddingY: 2 }}>
                        {filteredProducts("deactivated").map((item) => (
                            <ProdCard link={`/${item.title}`} gridSize={{ lg: 3, md: 4, sm: 6, xs: 12 }} key={item.id} item={item} />
                        ))}
                    </Grid>
                </CustomTabPanel>
            </Box>
        </Box>
    );
}