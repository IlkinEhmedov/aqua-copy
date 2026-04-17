"use client"
import { Fancybox } from "@fancyapps/ui";
import "@fancyapps/ui/dist/fancybox/fancybox.css";
import { Box } from "@mui/material";
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import { useEffect, useState } from "react";
import PortfolioCallery from "../PortfolioGallery";
import styles from "./tabs.module.scss";
import ListingTabs from "../tabListings/listings";
import { Grid, justifyContent } from "@mui/system";
import Link from "next/link";
import ProjectCard from "../ProjectCard/ProjectCard";
import SellerReviews from "../SellerReviews/review";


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
        'aria-controls': `simple-tabpanel-${index}`,
    };
}

export default function SellerTabs() {

    useEffect(() => {
        Fancybox.bind("[data-fancybox]", {});
        return () => Fancybox.destroy();
    }, []);

    const [value, setValue] = useState(0);

    const handleChange = (event, newValue) => {
        setValue(newValue);
    };
    return (
        <div className={styles.sellerTabs}>
            <Box sx={{ width: '100%' }}>
                <Box sx={{ borderBottom: 1, borderColor: '#2222220F' }}>
                    <Tabs
                        sx={{
                            "& .MuiTabs-indicator": {
                                display: 'none'
                            },
                        }}
                        className={styles.tabs}
                        value={value}
                        onChange={handleChange}
                        aria-label="basic tabs example"
                    >
                        <Tab
                            sx={{
                                "&.Mui-selected": {
                                    backgroundColor: "white",
                                    color: "#005BFE !important",
                                },
                            }}
                            className={styles.tab}
                            label="Listings"
                            {...a11yProps(0)}
                        />
                        <Tab
                            sx={{
                                "&.Mui-selected": {
                                    backgroundColor: "white",
                                    color: "#005BFE !important",
                                },
                            }}
                            className={styles.tab}
                            label="User reviews"
                            {...a11yProps(1)}
                        />
                        <Tab
                            sx={{
                                "&.Mui-selected": {
                                    backgroundColor: "white",
                                    color: "#005BFE !important",
                                },
                            }}
                            className={styles.tab}
                            label="Portfolio gallery"
                            {...a11yProps(2)}
                        />
                        <Tab
                            sx={{
                                "&.Mui-selected": {
                                    backgroundColor: "white",
                                    color: "#005BFE !important",
                                },
                            }}
                            className={styles.tab}
                            label="Documents"
                            {...a11yProps(3)}
                        />
                        <Tab
                            sx={{
                                "&.Mui-selected": {
                                    backgroundColor: "white",
                                    color: "#005BFE !important",
                                },
                            }}
                            className={styles.tab}
                            label="Completed projects"
                            {...a11yProps(4)}
                        />
                    </Tabs>
                </Box>

                {/* Listings */}
                <CustomTabPanel value={value} index={0}>
                    <ListingTabs />
                </CustomTabPanel>

                {/* Reviews */}
                <CustomTabPanel value={value} index={1}>
                    <SellerReviews/>
                </CustomTabPanel>

                {/* Gallery */}
                <CustomTabPanel value={value} index={2}>
                    <PortfolioCallery styles={styles} />
                </CustomTabPanel>

                {/* Documents */}
                <CustomTabPanel value={value} index={3}>
                    <Box className={styles.inner}>

                        <Grid container spacing={2} className={styles.videos}>
                            <Grid size={{ xl: 6, xs: 12 }} className={styles.video}>
                                <Box className={styles.link} style={{ justifyContent: "space-between" }}>
                                    <Box className={styles.left}>
                                        <Box className={styles.icon}>
                                            <img src={'/assets/svg/document.svg'} alt="document" />
                                        </Box>
                                        <span>projectno1.mp4</span>
                                    </Box>
                                    <Box className={styles.left}>
                                        <Link href={'#'} className={styles.view}>View</Link>
                                        <Link download href={'/assets/svg/download.svg'} className={styles.icon}>
                                            <img src={'/assets/svg/download.svg'} alt="download" />
                                        </Link>
                                    </Box>
                                </Box>
                            </Grid>
                            <Grid size={{ xl: 6, xs: 12 }} className={styles.video}>
                                <Box className={styles.link} style={{ justifyContent: "space-between" }}>
                                    <Box className={styles.left}>
                                        <Box className={styles.icon}>
                                            <img src={'/assets/svg/document.svg'} alt="document" />
                                        </Box>
                                        <span>projectno1.mp4</span>
                                    </Box>
                                    <Box className={styles.left}>
                                        <Link href={'#'} className={styles.view}>View</Link>
                                        <Link download href={'/assets/svg/download.svg'} className={styles.icon}>
                                            <img src={'/assets/svg/download.svg'} alt="download" />
                                        </Link>
                                    </Box>
                                </Box>
                            </Grid>
                            <Grid size={{ xl: 6, xs: 12 }} className={styles.video}>
                                <Box className={styles.link} style={{ justifyContent: "space-between" }}>
                                    <Box className={styles.left}>
                                        <Box className={styles.icon}>
                                            <img src={'/assets/svg/document.svg'} alt="document" />
                                        </Box>
                                        <span>projectno1.mp4</span>
                                    </Box>
                                    <Box className={styles.left}>
                                        <Link href={'#'} className={styles.view}>View</Link>
                                        <Link download href={'/assets/svg/download.svg'} className={styles.icon}>
                                            <img src={'/assets/svg/download.svg'} alt="download" />
                                        </Link>
                                    </Box>
                                </Box>
                            </Grid>
                        </Grid>
                    </Box>
                </CustomTabPanel>

                {/* Projects */}
                <CustomTabPanel value={value} index={4}>
                    <ProjectCard />
                    <ProjectCard />
                    <ProjectCard />
                </CustomTabPanel>
            </Box>
        </div>
    );
}