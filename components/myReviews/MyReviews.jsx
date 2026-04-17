"use client";

import React from "react";
import { Box, Button, Rating } from "@mui/material";
import ThumbUpOffAltIcon from "@mui/icons-material/ThumbUpOffAlt";
import styles from "./MyReviews.module.scss";
import Image from "next/image";

const myReviewsData = [
  {
    id: 1,
    groupDate: "12 March 2026",
    seller: "PSG Pool Services",
    name: "Michael D",
    rating: 4,
    text: "The perfect solution for maintaining optimal pH levels in the pool. I noticed a significant improvement in water quality!",
    likes: 2,
    image: "/assets/images/gallery/3.jpg",
  },
  {
    id: 2,
    groupDate: "12 March 2026",
    seller: "PSG Pool Services",
    name: "Michael D",
    rating: 4,
    text: "The perfect solution for maintaining optimal pH levels in the pool. I noticed a significant improvement in water quality!",
    likes: 2,
    image: "/assets/images/gallery/3.jpg",
  },
  {
    id: 3,
    groupDate: "8 February 2026",
    seller: "PSG Pool Services",
    name: "Michael D",
    rating: 4,
    text: "The perfect solution for maintaining optimal pH levels in the pool. I noticed a significant improvement in water quality!",
    likes: 2,
    image: "/assets/images/gallery/3.jpg",
  },
];

const groupedReviews = myReviewsData.reduce((acc, item) => {
  if (!acc[item.groupDate]) acc[item.groupDate] = [];
  acc[item.groupDate].push(item);
  return acc;
}, {});

export default function MyReviews() {
  return (
    <Box className={styles.myReviews}>
      {Object.entries(groupedReviews).map(([date, items]) => (
        <Box key={date} className={styles.group}>
          <p className={styles.groupDate}>{date}</p>

          {items.map((item) => (
            <Box key={item.id} className={styles.reviewCard}>
              <Box className={styles.head}>
                <Box className={styles.note}>
                  <a href="#">
                    {item.seller}
                    <Box>
                      <Image
                        src="/assets/svg/send2.svg"
                        alt='icon'
                        width={32}
                        height={32}
                      />
                    </Box>
                  </a>
                  <span>you wrote a review for the seller.</span>
                </Box>

                <Button className={styles.viewBtn}>View review</Button>
              </Box>

              <Box className={styles.userRow}>
                <Box className={styles.avatar}>
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={32}
                    height={32}
                  />
                </Box>

                <Box className={styles.userInfo}>
                  <span className={styles.name}>{item.name}</span>
                  <Rating size="small" value={item.rating} readOnly />
                </Box>
              </Box>

              <p className={styles.text}>{item.text}</p>

              <button className={styles.likeBtn}>
                <ThumbUpOffAltIcon sx={{ fontSize: 16 }} />
                {item.likes}
              </button>
            </Box>
          ))}
        </Box>
      ))}
    </Box>
  );
}
