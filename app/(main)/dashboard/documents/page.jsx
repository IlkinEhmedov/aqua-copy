"use client"
import UploadDocument from "@/components/improveModal/UploadDocument";
import { Button } from "@mui/material";
import { Box, Grid } from "@mui/system";
import Link from "next/link";
import { useState } from "react";
import styles from "./page.module.scss";

export default function Documents(params) {
    const [open, setOpen] = useState(false);
    return (
        <>
            <Box>
                <Box className={styles.top}>
                    <span className={styles.summary}>Update and manage documents</span>
                    <Button className={styles.add} onClick={() => setOpen(true)}>
                        <div className={styles.icon}>
                            <img src="/assets/svg/add-circle.svg" alt="add icon" />
                        </div>
                        Upload documents
                    </Button>
                </Box>

                <Box className={styles.inner}>

                    <Grid container spacing={1} className={styles.documents}>
                        <Grid size={12} className={styles.document}>
                            <Box className={styles.link} style={{ justifyContent: "space-between" }}>
                                <Box className={styles.left}>
                                    <Box className={styles.icon}>
                                        <img src={'/assets/svg/document.svg'} alt="document" />
                                    </Box>
                                    <span>projectno1.mp4</span>
                                    <span className={styles.type}>License</span>
                                </Box>
                                <Box className={styles.left}>
                                    <span className={styles.date}>05.07.2003</span>
                                    <Link href={'#'} className={styles.icon}>
                                        <img src={'/assets/svg/mdi_eye.svg'} alt="view" />
                                    </Link>
                                    <Box className={styles.icon}>
                                        <img src={'/assets/svg/trash.svg'} alt="remove" />
                                    </Box>
                                </Box>
                            </Box>
                        </Grid>
                        <Grid size={12} className={styles.document}>
                            <Box className={styles.link} style={{ justifyContent: "space-between" }}>
                                <Box className={styles.left}>
                                    <Box className={styles.icon}>
                                        <img src={'/assets/svg/document.svg'} alt="document" />
                                    </Box>
                                    <span>projectno1.mp4</span>
                                    <span className={styles.type}>Certificate</span>
                                </Box>
                                <Box className={styles.left}>
                                    <span className={styles.date}>05.07.2003</span>
                                    <Link href={'#'} className={styles.icon}>
                                        <img src={'/assets/svg/mdi_eye.svg'} alt="view" />
                                    </Link>
                                    <Box className={styles.icon}>
                                        <img src={'/assets/svg/trash.svg'} alt="remove" />
                                    </Box>
                                </Box>
                            </Box>
                        </Grid>
                        <Grid size={12} className={styles.document}>
                            <Box className={styles.link} style={{ justifyContent: "space-between" }}>
                                <Box className={styles.left}>
                                    <Box className={styles.icon}>
                                        <img src={'/assets/svg/document.svg'} alt="document" />
                                    </Box>
                                    <span>projectno1.mp4</span>
                                    <span className={styles.type}>Catalog</span>
                                </Box>
                                <Box className={styles.left}>
                                    <span className={styles.date}>05.07.2003</span>
                                    <Link href={'#'} className={styles.icon}>
                                        <img src={'/assets/svg/mdi_eye.svg'} alt="view" />
                                    </Link>
                                    <Box className={styles.icon}>
                                        <img src={'/assets/svg/trash.svg'} alt="remove" />
                                    </Box>
                                </Box>
                            </Box>
                        </Grid>
                    </Grid>
                </Box>

            </Box>

            <UploadDocument
                open={open}
                onClose={() => setOpen(false)}
            />
        </>

    )
}