import { Button, CardContent, Rating } from "@mui/material";
import { Box } from "@mui/system";
import Link from "next/link";
import styles from "./review.module.scss";
import Image from "next/image";
export default function SellerReviews(params) {
    const reviewData = [
        { star: 5, count: 35 },
        { star: 4, count: 7 },
        { star: 3, count: 3 },
        { star: 2, count: 1 },
        { star: 1, count: 2 },
    ];
    return (
        <Box className={styles.reviews}>

            <Box className={styles.infoCard}>
                <CardContent>
                    <Box className={styles.cardHead}>
                        <h3>User reviews</h3>
                        <Button className={styles.write}>
                            <Image
                                className={styles.icon}
                                width={20}
                                height={20}
                                alt="icon"
                                src={"/assets/svg/message-circle.svg"}
                            />
                            Write a review
                        </Button>
                    </Box>

                    <Box className={styles.reviewWrap}>
                        <Box className={styles.reviewLeft}>
                            <h2>4.0</h2>
                            <Rating value={4} readOnly />
                            <Link href="/">All 126 reviews</Link>
                        </Box>

                        <Box className={styles.reviewRight}>
                            {reviewData.map((item) => (
                                <Box key={item.star} className={styles.reviewRow}>
                                    <Rating value={item.star} readOnly size="small" />
                                    <Box className={styles.bar}>
                                        <Box
                                            className={styles.barFill}
                                            style={{ width: `${(item.count / 81) * 100}%` }}
                                        />
                                    </Box>
                                    <span>{item.count}</span>
                                </Box>
                            ))}
                        </Box>
                    </Box>
                </CardContent>
            </Box>

            <Box className={styles.allReviews}>
                <h4 className={styles.title}>
                    All reviews
                </h4>
                <Box className={styles.review}>
                    <Box className={styles.top}>
                        <Box className={styles.left}>
                            <Box className={styles.image}>
                                <img src="/assets/images/gallery/3.jpg" alt="Sarah J" />
                            </Box>
                            <Box sx={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                                <span className={styles.name}>Sarah J</span>
                                <Rating size="small" value={4} readOnly />
                            </Box>
                        </Box>
                        <span className={styles.date}>12 july 2026</span>
                    </Box>

                    <span className={styles.text}>Works great for keeping the pool water clean and clear. Easy to use and long-lasting tablets. Highly recommende</span>
                    <Button className={styles.readMore}>Read more</Button>

                </Box>
                <Box className={styles.review}>
                    <Box className={styles.top}>
                        <Box className={styles.left}>
                            <Box className={styles.image}>
                                <img src="/assets/images/gallery/3.jpg" alt="Sarah J" />
                            </Box>
                            <Box sx={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                                <span className={styles.name}>Sarah J</span>
                                <Rating size="small" value={4} readOnly />
                            </Box>
                        </Box>
                        <span className={styles.date}>12 july 2026</span>
                    </Box>

                    <span className={styles.text}>Works great for keeping the pool water clean and clear. Easy to use and long-lasting tablets. Highly recommende</span>
                    <Button className={styles.readMore}>Read more</Button>

                </Box>
                <Box className={styles.review}>
                    <Box className={styles.top}>
                        <Box className={styles.left}>
                            <Box className={styles.image}>
                                <img src="/assets/images/gallery/3.jpg" alt="Sarah J" />
                            </Box>
                            <Box sx={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                                <span className={styles.name}>Sarah J</span>
                                <Rating size="small" value={4} readOnly />
                            </Box>
                        </Box>
                        <span className={styles.date}>12 july 2026</span>
                    </Box>

                    <span className={styles.text}>Works great for keeping the pool water clean and clear. Easy to use and long-lasting tablets. Highly recommende</span>
                    <Button className={styles.readMore}>Read more</Button>

                </Box>
                <Box className={styles.review}>
                    <Box className={styles.top}>
                        <Box className={styles.left}>
                            <Box className={styles.image}>
                                <img src="/assets/images/gallery/3.jpg" alt="Sarah J" />
                            </Box>
                            <Box sx={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                                <span className={styles.name}>Sarah J</span>
                                <Rating size="small" value={4} readOnly />
                            </Box>
                        </Box>
                        <span className={styles.date}>12 july 2026</span>
                    </Box>

                    <span className={styles.text}>Works great for keeping the pool water clean and clear. Easy to use and long-lasting tablets. Highly recommende</span>
                    <Button className={styles.readMore}>Read more</Button>

                </Box>
            </Box>

        </Box>

    )
}