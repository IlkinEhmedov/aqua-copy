import { Box, Grid } from "@mui/material";
import React from "react";
import styles from "./footer.module.scss";
import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <Box className={styles.footerArea}>
      <Box className={styles.footerTopArea}>
        <Box className={`container ${styles.footerTop}`}>
          <Box className={styles.text}>
            <span>MOBILE APP</span>
            <p>
              Get our <span>mobile app</span> and manage your services anytime,
              anywhere.
            </p>
          </Box>
          <Box className={styles.img}>
            <Image
              width={203}
              height={124}
              src={"/assets/svg/mobile.svg"}
              alt="mobile"
            />
          </Box>
          <Box className={styles.images}>
            <Box className={styles.imgApp}>
              <Image
                width={100}
                height={200}
                src={"/assets/svg/google.svg"}
                alt="store"
              />
            </Box>
            <Box className={styles.imgApp}>
              <Image
                width={100}
                height={200}
                src={"/assets/svg/apple.svg"}
                alt="store"
              />
            </Box>
          </Box>
        </Box>
      </Box>

      <Box className={`container ${styles.footerBottom}`}>
        <Box className={styles.logo}>
          <Image
            width={100}
            height={200}
            src={"/assets/svg/logo.svg"}
            alt="logo"
          />
          <p>
            Easy access to water filtration and treatment products and services!
          </p>
        </Box>

        <Box className={styles.linksSocials}>
          {/* LINKS */}
          <Box className={styles.footerLinks}>
            <Box className={styles.column}>
              <h4>Company</h4>
              <Link href={"/about"}>About</Link>
              <Link href="#">Careers</Link>
              <Link href={"/contact"}>Contact</Link>
            </Box>

            <Box className={styles.column}>
              <h4>Products</h4>
              <Link href="#">Pools</Link>
              <Link href="#">SPA & Wellness</Link>
              <Link href="#">Treatment</Link>
              <Link href="#">Pools</Link>
              <Link href="#">Services</Link>
            </Box>

            <Box className={styles.column}>
              <h4>Support</h4>
              <Link href="#">Help Center</Link>
              <Link href="#">Terms</Link>
              <Link href="#">Privacy</Link>
            </Box>
          </Box>

          {/* SOCIALS */}
          <Box className={styles.socials}>
            <h4>SOCIALS</h4>
            <Box className={styles.link}>
              <a href="#">
                <Image
                  width={100}
                  height={200}
                  src={"/assets/svg/yt.svg"}
                  alt="yt"
                />
              </a>
              <a href="#">
                <Image
                  width={100}
                  height={200}
                  src={"/assets/svg/linkedin.svg"}
                  alt="in"
                />
              </a>
              <a href="#">
                <Image
                  width={100}
                  height={200}
                  src={"/assets/svg/face.svg"}
                  alt="face"
                />
              </a>
              <a href="#">
                <Image
                  width={100}
                  height={200}
                  src={"/assets/svg/insta.svg"}
                  alt="insta"
                />
              </a>
            </Box>
          </Box>
        </Box>
      </Box>

      {/* BOTTOM */}
      <Box className={styles.copyrights}>
        <Box className="container">
          <Box className={styles.text}>
            <p>
              <span>© 2026 Aquastore</span> All rights reserved.
            </p>
            <p>
              Made by <a href="#">✨ Proweb Agency ✨</a>
            </p>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
