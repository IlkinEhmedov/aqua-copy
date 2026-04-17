import React from "react";
import styles from "./prodCard.module.scss";
import { Box, Grid } from "@mui/material";
import Image from "next/image";
import Link from "next/link";

export default function ProdCard({ item, gridSize, link }) {
  return (
    <Grid size={gridSize ? gridSize : { lg: 2.4, md: 4, sm: 6, xs: 12 }}>
      <Link href={link ? link : `/products/${item.title}`}>
        <Box className={styles.prodCard}>
          <Box className={styles.img}>
            <Image
              className={styles.prodImg}
              width={240}
              height={220}
              src={item.image}
              alt="Prod Image"
            />

            {item.vip && (
              <Box className={styles.vip}>
                <Image
                  width={84}
                  height={30}
                  src={"/assets/svg/VIP.svg"}
                  alt="Vip icon"
                />
              </Box>
            )}

            <Box className={styles.heart}>
              <svg
                width="19"
                height="16"
                viewBox="0 0 19 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M0 5.36454C0 9.82229 3.685 12.1974 6.38183 14.324C7.33333 15.0739 8.25 15.7806 9.16667 15.7806C10.0833 15.7806 11 15.0748 11.9515 14.3231C14.6493 12.1983 18.3333 9.82229 18.3333 5.36546C18.3333 0.908623 13.2917 -2.25479 9.16667 2.03154C5.04167 -2.25479 0 0.90679 0 5.36454Z"
                  fill="#B7B7B7"
                />
              </svg>
            </Box>
            <Box
              className={styles.type}
              sx={{ display: "flex", alignItems: "center", gap: 1 }}
            >
              <Image
                width={18}
                height={18}
                src={
                  item.type === "Product"
                    ? "/assets/svg/prod.svg"
                    : "/assets/svg/service.svg"
                }
                alt="type icon"
              />
              <span>{item.type}</span>
            </Box>
          </Box>

          <Box className={styles.body}>
            <p className={styles.price}>${item.price}</p>
            <h3 className="one-line-ellipsis">{item.title}</h3>
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
              <Image
                className={styles.icon}
                width={12}
                height={12}
                src={"/assets/svg/star.svg"}
                alt="star icon"
              />
              <span className={styles.rate}>{item.rating}</span>
              <Image
                className={`${styles.commentIcon} ${styles.icon}`}
                width={12}
                height={12}
                src={"/assets/svg/comment.svg"}
                alt="comment icon"
              />
              <span className={styles.comment}>{item.comments} Comment</span>
            </Box>
            <hr />
            <span className={styles.date}>
              {item.location} • {item.date}
            </span>
          </Box>
        </Box>
      </Link>
    </Grid>
  );
}
