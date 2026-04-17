"use client"
import Breadcrumbs from "@/components/Breadcrumb";
import { Box, Grid } from "@mui/system";
import Image from "next/image";
import styles from "./projectDetails.module.scss";
import { Fancybox } from "@fancyapps/ui";
import "@fancyapps/ui/dist/fancybox/fancybox.css";
import { Button } from "@mui/material";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';

export default function ProjectDetails(params) {
const router = useRouter();
useEffect(() => {
    Fancybox.bind("[data-fancybox]", {});
    return () => Fancybox.destroy();
}, []);
    return (
        <>
            <Breadcrumbs />
            <Box className="container">
                <Box className={styles.projectDetails}>
                    <Box className={styles.top}>
                        <div className={styles.left}>
                            <Image
                                src="/assets/images/profile.jpg" // Replace with avatar image
                                alt="Seller Avatar"
                                width={80}
                                height={80}
                                className={styles.avatar}
                            />
                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: '4px', alignItems: 'flex-start' }}>
                                <div className={styles.nameAndBadges}>
                                    <div className={styles.name}>PSG Pool Services</div>
                                    <span className={styles.type}>Product and service seller</span>
                                </div>
                                <div className={styles.badges}>
                                    <div className={`${styles.badge} ${styles.verified}`}>
                                        <div className={styles.icon}>
                                            <Image
                                                src="/assets/svg/verified.svg" // Replace with avatar image
                                                alt="vip icon"
                                                width={13}
                                                height={13}
                                            />
                                        </div>
                                        <span>Verified</span>
                                    </div>
                                    <div className={`${styles.badge} ${styles.vip}`}>
                                        <div className={styles.icon}>
                                            <Image
                                                src="/assets/svg/vip2.svg" // Replace with avatar image
                                                alt="vip icon"
                                                width={13}
                                                height={13}
                                            />
                                        </div>
                                        <span>VIP Best Seller</span>
                                    </div>
                                </div>
                            </Box>
                        </div>
                        <Button onClick={() => router.back()} className={styles.back}>
                            <span>Back to seller profile</span>
                        </Button>
                    </Box>

                    <Box className={styles.card}>
                        <span className={styles.tag}>
                            Project name
                        </span>
                        <Box className={styles.bottom}>
                            <Box className={styles.left}>
                                <h2 className={styles.name}>Modern Residential Pool Water Filtration & Chlorination System</h2>
                                <p className={styles.desc}>
                                    Water filtration & treatment /
                                    Reverse Osmosis Systems (RO) /
                                    Sea Water RO Systems (SWRO)
                                </p>
                            </Box>
                            <Box className={styles.image}>
                                <img src="/assets/svg/filter.svg" alt="" />
                            </Box>
                        </Box>
                    </Box>

                    <Grid container spacing={2} >
                        <Grid size={{ md: 6 }}>
                            <div className={styles.card}>
                                <span className={styles.tag}>Project details</span>
                                <span className={`${styles.desc} ${styles.second}`}>Complete installation of an advanced pool water treatment system for a private residential villa. The project included a multi-stage filtration system, automatic chlorine dosing, and UV sterilization to ensure crystal-clear and hygienic water. Designed for energy efficiency and low maintenance, the system provides consistent water quality and long-term durability. Suitable for medium to large-sized swimming pools.</span>
                            </div>
                        </Grid>

                        <Grid size={{ md: 6 }}>
                            <div className={styles.card}>
                                <span className={styles.tag}>Location and other details</span>
                                <div className={styles.info}>
                                    <div className={styles.row}>
                                        <span>Location:</span>
                                        <span>Azerbaijan</span>
                                    </div>
                                    <div className={styles.row}>
                                        <span>Project size:</span>
                                        <span>25-40m²</span>
                                    </div>
                                    <div className={styles.row}>
                                        <span>Client type:</span>
                                        <span>Private Villa Pool</span>
                                    </div>
                                    <div className={styles.row}>
                                        <span>Year:</span>
                                        <span>20115</span>
                                    </div>
                                </div>
                            </div>
                        </Grid>
                    </Grid>

                    <Box className={styles.card}>
                        <span className={styles.tag}>Project photos</span>

                        <Grid container spacing={2} className={styles.gallery}>
                            {[
                                "/assets/images/gallery/1.jpg",
                                "/assets/images/gallery/2.jpg",
                                "/assets/images/gallery/3.jpg",
                                "/assets/images/gallery/4.jpg",
                                "/assets/images/gallery/5.jpg",
                            ].map((img, i) => (
                                <Grid size={{ lg: 3, md: 4, xs: 6 }} key={i} className={styles.imgCard}>
                                    <img src={img} alt="portfolio" className={styles.image} />

                                    <div className={styles.overlay}>
                                        <a
                                            href={img}
                                            data-fancybox="Project image"
                                            className={styles.viewBtn}
                                        >
                                            View Image
                                        </a>
                                    </div>
                                </Grid>
                            ))}
                        </Grid>
                    </Box>

                    <Box className={styles.actions}>
                        <Button className={`${styles.button} ${styles.disable}`}><ChevronLeftIcon fontSize="small" /></Button>
                        <Button className={styles.button}>
                            <span>Next project</span>
                            <NavigateNextIcon fontSize="medium" />
                        </Button>
                    </Box>

                </Box>
            </Box>
        </>


    )

}