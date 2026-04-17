"use client";

import { Button, Popover } from "@mui/material";
import { Box, Grid } from "@mui/system";
import { useState } from "react";
import styles from "./dashboard.module.scss";

import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DateCalendar } from "@mui/x-date-pickers/DateCalendar";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import Graph from "@/components/Graph";

export default function DashboardPage() {
    const [anchorEl, setAnchorEl] = useState(null);

    const handleOpen = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const open = Boolean(anchorEl);

    return (
        <Box className={styles.dashboard}>

            {/* Top */}
            <Box className={styles.top}>
                <span className={styles.summary}>
                    Summary of your account activity
                </span>

                <Box className={styles.right}>
                    <Button className={`${styles.button} ${styles.active}`}>Last 7 days</Button>
                    <Button className={styles.button}>This month</Button>

                    <Box
                        className={styles.button}
                        onClick={handleOpen}
                    >
                        <Box className={styles.icon}>

                            <img src="/assets/svg/menu-board.svg" alt="calendar icon" />
                        </Box>
                    </Box>

                    {/* 📅 Calendar Popup */}
                    <Popover
                        disableScrollLock
                        open={open}
                        anchorEl={anchorEl}
                        onClose={handleClose}
                        anchorOrigin={{
                            vertical: "bottom",
                            horizontal: "left",
                        }}
                        slotProps={{
                            paper: {
                                sx: {
                                    boxShadow: "none",
                                    borderRadius: "20px",
                                    border: "1px solid #ececec", // optional (looks better without shadow)
                                },
                            },
                        }}
                    >
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DateCalendar
                                sx={{
                                    "& *": {
                                        fontFamily: "var(--flex)",
                                        fontWeight: 400,
                                    },
                                }}
                            />
                        </LocalizationProvider>
                    </Popover>
                </Box>
            </Box>

            {/* Statistic Cards */}
            <Grid container spacing={1.5} className={styles.statistics}>
                <Grid size={{ lg: 3, md: 4, sm: 6, xs: 12 }} className={styles.statistic}>
                    <span className={styles.name}>Active Listings</span>
                    <Box className={styles.icon}>
                        <img src="/assets/svg/grid-edit.svg" alt="statistic icon" />
                    </Box>
                    <Box className={styles.count}>
                        118
                        <span> /listings</span>
                    </Box>
                </Grid>
                <Grid size={{ lg: 3, md: 4, sm: 6, xs: 12 }} className={styles.statistic}>
                    <span className={styles.name}>VIP Listings</span>
                    <Box className={styles.icon}>
                        <img src="/assets/svg/favorite-chart.svg" alt="statistic icon" />
                    </Box>
                    <Box className={styles.count}>
                        14
                        <span> /listings</span>
                    </Box>
                </Grid>
                <Grid size={{ lg: 3, md: 4, sm: 6, xs: 12 }} className={styles.statistic}>
                    <span className={styles.name}>Active Listings</span>
                    <Box className={styles.icon}>
                        <img src="/assets/svg/grid-edit.svg" alt="statistic icon" />
                    </Box>
                    <Box className={styles.count}>
                        118
                        <span> /listings</span>
                    </Box>
                </Grid>
                <Grid size={{ lg: 3, md: 4, sm: 6, xs: 12 }} className={styles.statistic}>
                    <span className={styles.name}>VIP Listings</span>
                    <Box className={styles.icon}>
                        <img src="/assets/svg/favorite-chart.svg" alt="statistic icon" />
                    </Box>
                    <Box className={styles.count}>
                        14
                        <span> /listings</span>
                    </Box>
                </Grid>
            </Grid>

            {/* Statistic Graphs */}
            <Grid container spacing={2}>
                <Grid size={{ lg: 6, sm: 12, xs: 12 }} className={styles.graphContainer}>
                    <span className={styles.title}>• Views Overview</span>
                    <Box className={styles.total}>
                        <Box className={styles.left}>
                            <Box className={styles.icon}>
                                <img src="/assets/svg/mdi_eye.svg" alt="eye icon" />
                            </Box>
                            <span>Total Views</span>
                        </Box>
                        <Box className={styles.right}>
                            32.418 <span>/ views</span>
                        </Box>
                    </Box>

                    {/* Graph */}
                    <Graph styles={styles} />
                </Grid>
                <Grid size={{ lg: 6, sm: 12, xs: 12 }} className={styles.graphContainer}>
                    <span className={styles.title}>• Views by Region</span>
                    <Box className={styles.countries}>
                        <Box className={styles.row}>
                            <Box className={styles.left}>
                                <span className={styles.number}>1.</span>
                                <Box className={styles.flag}><img src="/assets/images/flag1.png" alt="UAE" /></Box>
                                <span className={styles.name}>UAE</span>
                            </Box>
                            <Box className={styles.right}>
                                1248 <span>/ views</span>
                            </Box>
                        </Box>
                        <Box className={styles.row}>
                            <Box className={styles.left}>
                                <span className={styles.number}>2.</span>
                                <Box className={styles.flag}><img src="/assets/images/flag2.png" alt="Azerbaijan" /></Box>
                                <span className={styles.name}>Azerbaijan</span>
                            </Box>
                            <Box className={styles.right}>
                                888 <span>/ views</span>
                            </Box>
                        </Box>
                        <Box className={styles.row}>
                            <Box className={styles.left}>
                                <span className={styles.number}>3.</span>
                                <Box className={styles.flag}><img src="/assets/images/flag3.png" alt="Turkey" /></Box>
                                <span className={styles.name}>Turkey</span>
                            </Box>
                            <Box className={styles.right}>
                                6.284 <span>/ views</span>
                            </Box>
                        </Box>
                        <Box className={styles.row}>
                            <Box className={styles.left}>
                                <span className={styles.number}>4.</span>
                                <Box className={styles.flag}><img src="/assets/images/flag2.png" alt="Saudia Arabia" /></Box>
                                <span className={styles.name}>Saudia Arabia</span>
                            </Box>
                            <Box className={styles.right}>
                                9.583 <span>/ views</span>
                            </Box>
                        </Box>
                        <Box className={styles.row}>
                            <Box className={styles.left}>
                                <span className={styles.number}>5.</span>
                                <Box className={styles.flag}><img src="/assets/images/flag1.png" alt="Qatar" /></Box>
                                <span className={styles.name}>Qatar</span>
                            </Box>
                            <Box className={styles.right}>
                                10.250 <span>/ views</span>
                            </Box>
                        </Box>
                    </Box>
                </Grid>
            </Grid>
        </Box>
    );
}