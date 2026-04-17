import React from 'react'
import styles from "./statics.module.scss"
import { Box, Grid } from '@mui/material'
import Image from 'next/image'

export default function Statistics() {
    return (
        <div className="container">

            <Box className={styles.statistics}>
                <Grid container spacing={2}>
                    <Grid size={{ lg: 3, md: 4, sm: 6, xs: 12 }} className={styles.stat}>
                        <Box className={styles.icon}><Image alt='statistica icon' width={28} height={28} src={'/assets/svg/building.svg'} /></Box>
                        <Box className={styles.content}>
                            <p>2,500+</p>
                            <span>Active suppliers</span>
                        </Box>
                    </Grid>
                    <Grid size={{ lg: 3, md: 4, sm: 6, xs: 12 }} className={styles.stat}>
                        <Box className={styles.icon}><Image alt='statistica icon' width={28} height={28} src={'/assets/svg/box.svg'} /></Box>
                        <Box className={styles.content}>
                            <p>120+</p>
                            <span>Product listed</span>
                        </Box>
                    </Grid>
                    <Grid size={{ lg: 3, md: 4, sm: 6, xs: 12 }} className={styles.stat}>
                        <Box className={styles.icon}><Image alt='statistica icon' width={28} height={28} src={'/assets/svg/global.svg'} /></Box>
                        <Box className={styles.content}>
                            <p>2,346+</p>
                            <span>Countries covered</span>
                        </Box>
                    </Grid>
                    <Grid size={{ lg: 3, md: 4, sm: 6, xs: 12 }} className={styles.stat}>
                        <Box className={styles.icon}><Image alt='statistica icon' width={28} height={28} src={'/assets/svg/people.svg'} /></Box>
                        <Box className={styles.content}>
                            <p>12,000+</p>
                            <span>B2B buyers</span>
                        </Box>
                    </Grid>
                </Grid>
            </Box>
        </div>

    )
}
