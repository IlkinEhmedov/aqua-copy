import Breadcrumbs from "@/components/Breadcrumb";
import PhoneIcon from "@mui/icons-material/Phone";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import { Box, Button, IconButton } from "@mui/material";
import { Grid } from "@mui/system";
import Image from "next/image";
import styles from "./seller.module.scss";
import parse from "html-react-parser";
import Link from "next/link";
import SellerTabs from "@/components/SellerTabs/tabs";

export default function SellerPage() {
    const descriptionFromApi = `
                        <p>Works great for keeping the pool water clean and clear. Easy to use and long-lasting tablets. Highly recommende</p>
                        <br/>
                        <p>Works great for keeping the pool water clean and clear. Easy to use and long-lasting tablets. Highly recommende</p>`;

    return (
        <>
            <Breadcrumbs />
            <div className={`container ${styles.sellerPage}`}>
                {/* Banner */}
                <Image
                    src="/assets/images/sellerBanner.png" // Replace with your uploaded image path
                    alt="Pool Banner"
                    width={1200}
                    height={300}
                    className={styles.banner}
                />

                {/* Seller info */}
                <div className={styles.sellerInfo}>
                    {/* Top section */}
                    <div className={styles.top}>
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
                                </div>
                                <span className={styles.type}>Product and service seller</span>
                            </Box>
                        </div>

                        <div className={styles.right}>
                            <Button
                                variant="contained"
                                startIcon={<PhoneIcon />}
                                color="primary"
                            >
                                (+32) 123-**-**
                            </Button>
                            <Button
                                variant="contained"
                                startIcon={<WhatsAppIcon />}
                                color="success"
                            >
                                WhatsApp
                            </Button>
                        </div>
                    </div>

                    <Grid container spacing={4}>

                        {/* Description */}
                        <Grid size={{ md: 6, sm: 12 }} className={styles.description}>
                            <h2>Seller Description</h2>
                            {parse(descriptionFromApi)}
                        </Grid>

                        {/* Details */}
                        <Grid size={{ md: 6, sm: 12 }} className={styles.details}>
                            <div className={styles.detailItem}>
                                <span>User Reviews:</span>
                                <span>⭐ 4.8 (3,112 Comments)</span>
                            </div>
                            <div className={styles.detailItem}>
                                <span>Listings:</span>
                                <span>1,245 Listings</span>
                            </div>
                            <div className={styles.detailItem}>
                                <span>Country / City:</span>
                                <span>Azerbaijan, Baku</span>
                            </div>
                            <div className={styles.detailItem}>
                                <span>Year Established:</span>
                                <span>2015</span>
                            </div>
                            <div className={styles.detailItem}>
                                <span>License Number:</span>
                                <span>123456</span>
                            </div>
                            <div className={styles.detailItem}>
                                <span>Years of Experience:</span>
                                <span>1-3 years</span>
                            </div>
                            <div className={styles.detailItem}>
                                <span>Company Size:</span>
                                <span>1-10</span>
                            </div>
                            <div className={styles.detailItem}>
                                <span>Working Hours:</span>
                                <span>08:00 AM - 05:00 PM</span>
                            </div>

                            <div className={styles.detailItem}>
                                <span>Socials</span>
                                <div className={styles.socials}>
                                    <Link href={'/'} className={styles.iconButton}>
                                        <Image
                                            src="/assets/svg/insta.svg" // Replace with avatar image
                                            alt="instagram icon"
                                            width={20}
                                            height={20}
                                        />
                                        <span>Instagram</span>
                                    </Link>
                                    <Link href={'/'} className={styles.iconButton}>
                                        <Image
                                            src="/assets/svg/face.svg" // Replace with avatar image
                                            alt="facebook icon"
                                            width={20}
                                            height={20}
                                        />
                                        <span>Facebook</span>
                                    </Link>
                                    <Link href={'/'} className={styles.iconButton}>
                                        <Image
                                            src="/assets/svg/twitter.svg" // Replace with avatar image
                                            alt="twitter icon"
                                            width={20}
                                            height={20}
                                        />
                                        <span>Twitter</span>
                                    </Link>
                                </div>
                            </div>
                        </Grid>
                    </Grid>

                </div>

                {/* Seller tabs */}
                <SellerTabs />
            </div >
        </>

    );
}