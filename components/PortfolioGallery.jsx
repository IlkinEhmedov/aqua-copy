import { Grid } from '@mui/material';
import { Box } from '@mui/system';
import Link from 'next/link';
export default function PortfolioCallery({ styles }) {
    return (
        <>
            <Box className={styles.inner}>
                <span className={styles.title}>Project photos</span>
                <Grid container spacing={2} className={styles.gallery}>
                    {[
                        "/assets/images/gallery/1.jpg",
                        "/assets/images/gallery/2.jpg",
                        "/assets/images/gallery/3.jpg",
                        "/assets/images/gallery/4.jpg",
                        "/assets/images/gallery/5.jpg",
                    ].map((img, i) => (
                        <Grid size={{ md: 2.4, lg: 3, md: 4, xs: 6 }} key={i} className={styles.card}>
                            <img src={img} alt="portfolio" className={styles.image} />

                            <div className={styles.overlay}>
                                <a
                                    href={img}
                                    data-fancybox="gallery"
                                    className={styles.viewBtn}
                                >
                                    View Image
                                </a>
                            </div>
                        </Grid>
                    ))}
                </Grid>
            </Box>

            <Box className={styles.inner}>
                <span className={styles.title}>Videos</span>
                <Grid container spacing={2} className={styles.videos}>
                    <Grid size={{ md: 6, xs: 12 }} className={styles.video}>
                        <Link className={styles.link} href={'#'}>
                            <Box className={styles.icon}>
                                <img src={'/assets/svg/video.svg'} alt="video" />
                            </Box>
                            <span>projectno1.mp4</span>
                        </Link>
                    </Grid>
                    <Grid size={{ md: 6, xs: 12 }} className={styles.video}>
                        <Link className={styles.link} href={'#'}>
                            <Box className={styles.icon}>
                                <img src={'/assets/svg/video.svg'} alt="video" />
                            </Box>
                            <span>projectno1.mp4</span>
                        </Link>
                    </Grid>
                    <Grid size={{ md: 6, xs: 12 }} className={styles.video}>
                        <Link className={styles.link} href={'#'}>
                            <Box className={styles.icon}>
                                <img src={'/assets/svg/video.svg'} alt="video" />
                            </Box>
                            <span>projectno1.mp4</span>
                        </Link>
                    </Grid>
                </Grid>

            </Box>

            <Box className={styles.inner}>
                <span className={styles.title}>before/after</span>
                <Grid container spacing={2} className={styles.results}>

                    <Grid size={{ md: 6, xs: 12 }} className={styles.result}>
                        <p className={styles.name}><span>Name:</span> Pool project 1</p>
                        <Grid container spacing={2} className={styles.results}>
                            <Grid size={{ md: 6, xs: 12 }} className={styles.image}>
                                <div className={styles.overlay}>
                                    <a
                                        href={'/assets/images/gallery/1.jpg'}
                                        data-fancybox="result-1"
                                        className={styles.viewBtn}
                                    >
                                        View Image
                                    </a>
                                </div>
                                <img src={'/assets/images/gallery/1.jpg'} alt="result" />
                                <span className={`${styles.type} ${styles.before}`}>Before</span>
                            </Grid>
                            <Grid size={{ md: 6, xs: 12 }} className={styles.image}>
                                <div className={styles.overlay}>
                                    <a
                                        href={'/assets/images/gallery/2.jpg'}
                                        data-fancybox="result-1"
                                        className={styles.viewBtn}
                                    >
                                        View Image
                                    </a>
                                </div>
                                <img src={'/assets/images/gallery/2.jpg'} alt="result" />
                                <span className={`${styles.type} ${styles.after}`}>After</span>
                            </Grid>
                        </Grid>
                    </Grid>

                    <Grid size={{ md: 6, xs: 12 }} className={styles.result}>
                        <p className={styles.name}><span>Name:</span> Pool project 2</p>
                        <Grid container spacing={2} className={styles.results}>
                            <Grid size={{ md: 6, xs: 12 }} className={styles.image}>
                                <div className={styles.overlay}>
                                    <a
                                        href={'/assets/images/gallery/3.jpg'}
                                        data-fancybox="result-2"
                                        className={styles.viewBtn}
                                    >
                                        View Image
                                    </a>
                                </div>
                                <img src={'/assets/images/gallery/3.jpg'} alt="result" />
                                <span className={`${styles.type} ${styles.before}`}>Before</span>
                            </Grid>
                            <Grid size={{ md: 6, xs: 12 }} className={styles.image}>
                                <div className={styles.overlay}>
                                    <a
                                        href={'/assets/images/gallery/4.jpg'}
                                        data-fancybox="result-2"
                                        className={styles.viewBtn}
                                    >
                                        View Image
                                    </a>
                                </div>
                                <img src={'/assets/images/gallery/4.jpg'} alt="result" />
                                <span className={`${styles.type} ${styles.after}`}>After</span>
                            </Grid>
                        </Grid>
                    </Grid>
                </Grid>

            </Box>
        </>

    );
}