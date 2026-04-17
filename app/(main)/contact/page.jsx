"use client";
import React, { useState } from "react";
import styles from "./page.module.scss";
import Breadcrumbs from "@/components/Breadcrumb";
import { Box, Grid } from "@mui/system";
import Image from "next/image";
import Statistics from "@/components/statistics/Statistics";
import Footer from "@/components/footer/Footer";

const Contact = () => {
  return (
    <>
      <Breadcrumbs />
      <Box className="container">
        <Grid container spacing={3} className={styles.contactArea}>
          <Grid size={{ lg: 6, md: 6, sm: 6, xs: 12 }} className={styles.left}>
            <Box className={styles.icon}>
              <Image
                width={52}
                height={52}
                alt="icon"
                src={"/assets/svg/headphone.svg"}
              />
            </Box>

            <h1>Contact Us</h1>
            <p>
              Get in touch with us for any questions, support, or feedback —
              we’re here to help.
            </p>

            <Box className={styles.arrow}>
              <Image
                width={64}
                height={36}
                alt="arrow"
                src={"/assets/svg/arrow-right.svg"}
              />
            </Box>
          </Grid>

          <Grid
            size={{ lg: 6, md: 6, sm: 6, xs: 12 }}
            className={`${styles.contact} `}
          >
            <Box className={styles.right}>
              <Box className={styles.card}>
                <Box className={styles.info}>
                  <Box className={styles.infoBox}>
                    <Box
                      sx={{ display: "flex", alignItems: "center", gap: "8px" }}
                    >
                      <Box className={styles.icon}>
                        <Image
                          width={20}
                          height={20}
                          alt="icon"
                          src={"./assets/svg/call.svg"}
                        ></Image>
                      </Box>
                      <span>Phone number</span>
                    </Box>
                    <p className={styles.num}>+123 54 345 76</p>
                  </Box>

                  <Box className={styles.infoBox}>
                    <Box
                      sx={{ display: "flex", alignItems: "center", gap: "8px" }}
                    >
                      <Box className={styles.icon}>
                        <Image
                          width={20}
                          height={20}
                          alt="icon"
                          src={"./assets/svg/sms.svg"}
                        ></Image>
                      </Box>
                      <span>E-mail</span>
                    </Box>
                    <p>aqua@gmail.com</p>
                  </Box>

                  <Box className={styles.infoBox}>
                    <Box
                      sx={{ display: "flex", alignItems: "center", gap: "8px" }}
                    >
                      <Box className={styles.icon}>
                        <Image
                          width={20}
                          height={20}
                          alt="icon"
                          src={"./assets/svg/location.svg"}
                        ></Image>
                      </Box>
                      <span>Location</span>
                    </Box>
                    <p>locationmnnnnn</p>
                  </Box>
                </Box>
                <Box className={styles.iframe}>
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3039.282055797305!2d49.85045431562947!3d40.37731797936932!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40307d065873995f%3A0x6e9f029b35728330!2s28%20May%2C%20Baku%2C%20Azerbaijan!5e0!3m2!1sen!2sus!4v1670000000000!5m2!1sen!2sus"
                    width="100%"
                    height="205"
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                </Box>
              </Box>
            </Box>
          </Grid>
        </Grid>
        
      </Box>
      
    </>
  );
};

export default Contact;
