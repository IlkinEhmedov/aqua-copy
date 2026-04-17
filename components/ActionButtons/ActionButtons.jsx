"use client";
import { Box, Button } from "@mui/material";
import React from "react";
import styles from "./ActionButtons.module.scss";
import Image from "next/image";
import Link from "next/link";

export default function ActionButtons() {
  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };
  return (
    <Box className={styles.buttons}>
      <Link href={"/message"} className={styles.btn}>
        <Box className={styles.icon}>
          <Image
            alt="message icon"
            width={24}
            height={24}
            src={"/assets/svg/message.svg"}
          />
        </Box>
        <span>Message</span>
      </Link>
      <hr />
      <Link href={"/calculator"} className={styles.btn}>
        <Box className={styles.icon}>
          <Image
            alt="message icon"
            width={24}
            height={24}
            src={"/assets/svg/calculator.svg"}
          />
        </Box>
        <span>Calculator</span>
      </Link>
      <hr />
      <Button className={styles.btn} onClick={handleBackToTop}>
        <Box className={styles.icon}>
          <Image
            alt="message icon"
            width={24}
            height={24}
            src={"/assets/svg/send.svg"}
          />
        </Box>
        <span>Back to top</span>
      </Button>
    </Box>
  );
}
