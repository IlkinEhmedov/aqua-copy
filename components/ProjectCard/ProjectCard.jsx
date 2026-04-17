import { Box, Grid } from "@mui/system";
import styles from "./ProjectCard.module.scss"
import Link from "next/link";
import EastIcon from '@mui/icons-material/East';
import { usePathname } from "next/navigation";

export default function ProjectCard() {
    const pathname = usePathname();
    return (
        <Grid container spacing={2} className={styles.projectCard}>
            <Grid size={{ md: 2 }} className={styles.left}>
                <Box className={styles.image}>
                    <img src="/assets/images/gallery/1.jpg" alt="Project image" />
                    <Box className={styles.type}>+2 photos</Box>
                </Box>
                <Link className={styles.seeDetails} href={`${pathname}/sellerDetails`} >See details <EastIcon fontSize="small" /></Link>
            </Grid>
            <Grid size={{ md: 10 }} className={styles.right}>
                <Box className={styles.detail}>
                    <span>Project name</span>
                    <span>Pool Project 1</span>
                </Box>
                <Box className={styles.detail}>
                    <span>Description</span>
                    <span>Works great for keeping the pool water clean and clear. Easy to use and long-lasting tablets. Highly recommendesssssssssssssssssssssssssssss</span>
                </Box>
                <Box className={styles.detail}>
                    <span>Project category</span>
                    <span>Water treatment/jhgjhgj/kl;</span>
                </Box>
                <Box className={styles.detail}>
                    <span>Location</span>
                    <span>Azerbaijan baku   </span>
                </Box>
                <Box className={styles.detail}>
                    <span>Year</span>
                    <span>2015</span>
                </Box>
            </Grid>
        </Grid>
    )
}