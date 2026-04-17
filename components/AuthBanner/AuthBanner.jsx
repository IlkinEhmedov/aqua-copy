"use client";
import { Box } from "@mui/material";
import Image from "next/image";
import styles from "./authBanner.module.scss";
import Link from "next/link";

const AuthBanner = () => {
  return (
    <Box className={styles.left}>
      <Box className={styles.image}>
        <Box className={styles.logo}>
          <Link href={"/"}>
            <Image
              width={100}
              height={200}
              src="/assets/svg/logo.svg"
              alt="logo"
            />
          </Link>
        </Box>

        <h1>The Global B2B Marketplace for Pools, Spa & Water Technologies</h1>

        <Image width={200} height={20} alt="bg" src="/assets/images/hero.png" />
      </Box>
    </Box>
  );
};

export default AuthBanner;
