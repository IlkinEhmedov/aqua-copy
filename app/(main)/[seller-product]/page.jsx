"use client";
import Breadcrumbs from "@/components/Breadcrumb";
import { Box, Button, Card, CardContent, Rating } from "@mui/material";
import React, { useState, useRef, useEffect } from "react";
import styles from "./page.module.scss";
import Image from "next/image";
import Link from "next/link";
import Stack from "@mui/material/Stack";
import Grid from "@mui/material/Grid";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import LocalPhoneIcon from "@mui/icons-material/LocalPhone";

import Statistics from "@/components/statistics/Statistics";
import Footer from "@/components/footer/Footer";
import { products } from "@/data/data";
import ProdCard from "@/components/prodCard/ProdCard";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Thumbs } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import { Fancybox } from "@fancyapps/ui";
import "@fancyapps/ui/dist/fancybox/fancybox.css";
import ReviewModal from "@/components/improveModal/reviewModal";
import ReportModal from "@/components/improveModal/reportModal";

const productImages = [
  "/assets/images/details1.png",
  "/assets/images/details2.png",
  "/assets/images/details2.png",
  "/assets/images/details2.png",
  "/assets/images/details2.png",
  "/assets/images/details2.png",
  "/assets/images/details2.png",
  "/assets/images/details2.png",
  "/assets/images/details2.png",
  "/assets/images/details2.png",
];
const reviewData = [
  { star: 5, count: 35 },
  { star: 4, count: 7 },
  { star: 3, count: 3 },
  { star: 2, count: 1 },
  { star: 1, count: 2 },
];

export default function Detail() {
  const [openReview, setopenReview] = useState(false);
  const [openReport, setopenReport] = useState(false);

  const [thumbsSwiper, setThumbsSwiper] = useState(null);

  const handleMove = (e) => {
    const img = e.currentTarget.querySelector("img");
    if (!img) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    img.style.transform = "scale(2)";
    img.style.transformOrigin = `${x}% ${y}%`;
  };

  const handleLeave = (e) => {
    const img = e.currentTarget.querySelector("img");
    if (!img) return;

    img.style.transform = "scale(1)";
    img.style.transformOrigin = "center center";
  };

  useEffect(() => {
    Fancybox.bind("[data-fancybox]", {});
    return () => Fancybox.destroy();
  }, []);
  return (
    <>
      <Box className={`container ${styles.detail}`}>
        <Breadcrumbs />
      </Box>
      <Box className="container">
        <Box className={styles.detailArea}>
          <Box className={styles.top}>
            <h1>HQUA-TWS-12 Ultraviolet Water Purifier Filter </h1>
            <div className={styles.topRight}>
              <p className={styles.price}>
                <span>$</span>
                259
              </p>
              <Box className={styles.type}>
                <Box className={styles.icon}>
                  <Image
                    width={12}
                    height={12}
                    alt="icon"
                    src={"/assets/svg/headphone_gray.svg"}
                  ></Image>
                </Box>
                <p>Service</p>
              </Box>
            </div>
          </Box>
          <Grid container spacing={3} className={styles.mainArea}>
            <Grid size={{ md: 8, sm: 12 }} className={styles.left}>
              <Card className={styles.sliderCard}>
                <CardContent className={styles.sliderContent}>
                  <Box className={styles.imageWrapper}>
                    {/* HEADER */}
                    <Box className={styles.sliderHeader}>
                      <Button className={styles.actionBtn}>
                        <Box className={styles.icon}>
                          <Image
                            width={20}
                            height={20}
                            alt="icon"
                            src="/assets/svg/solar_heart-bold.svg"
                          />
                        </Box>
                        Favorite
                      </Button>

                      <Button className={styles.actionBtn}>
                        <Box className={styles.icon}>
                          <Image
                            width={20}
                            height={20}
                            alt="icon"
                            src="/assets/svg/mdi_share.svg"
                          />
                        </Box>
                        Share
                      </Button>
                    </Box>

                    <Box className={styles.vip}>
                      <Image
                        width={84}
                        height={30}
                        src="/assets/svg/VIP.svg"
                        alt="Vip icon"
                      />
                    </Box>
                    <Swiper
                      modules={[Navigation, Thumbs]}
                      loop={true}
                      navigation
                      slidesPerView={1}
                      spaceBetween={0}
                      speed={800}
                      thumbs={{
                        swiper:
                          thumbsSwiper && !thumbsSwiper.destroyed
                            ? thumbsSwiper
                            : null,
                      }}
                    >
                      {productImages.map((item, index) => (
                        <SwiperSlide key={index}>
                          <Box
                            href={item}
                            data-fancybox="Product image"
                            className={styles.mainImageBox}
                            onMouseMove={handleMove}
                            onMouseLeave={handleLeave}
                          >
                            <Image
                              src={item}
                              alt={`product-${index}`}
                              fill
                              className={styles.mainImage}
                            />
                          </Box>
                        </SwiperSlide>
                      ))}
                    </Swiper>
                  </Box>

                  {/* THUMBS */}
                  <Swiper
                    modules={[Thumbs]}
                    onSwiper={setThumbsSwiper}
                    spaceBetween={10}
                    slidesPerView={8}
                    className={styles.thumbsSwiper}
                  >
                    {productImages.map((item, index) => (
                      <SwiperSlide key={index}>
                        <Box className={styles.thumb}>
                          <Image
                            src={item}
                            alt={`thumb-${index}`}
                            fill
                            className={styles.thumbImage}
                          />
                        </Box>
                      </SwiperSlide>
                    ))}
                  </Swiper>
                </CardContent>
              </Card>

              <Card className={styles.infoCard}>
                <CardContent>
                  <Box className={styles.cardHead}>
                    <h3>Product details</h3>
                    <p>
                      Posted on: <span>5th March 2026</span>
                    </p>
                  </Box>

                  <Box className={styles.metaList}>
                    <p>
                      <span>Listing ID:</span> 795888
                    </p>
                    <p>
                      <span>Category:</span> Pool Chemical Products
                    </p>
                    <p>
                      <span>Subcategory:</span> Chlorine
                    </p>
                  </Box>

                  <Box className={styles.description}>
                    <span>Description:</span>
                    <ul>
                      <li>Stylish slim-design chlorine tablets</li>
                      <li>Helps maintain proper chlorine levels</li>
                      <li>Prevents algae and bacteria growth</li>
                      <li>More hygienic water in pools</li>
                      <li>Suitable for residential swimming pools</li>
                    </ul>
                  </Box>
                </CardContent>
              </Card>

              <Card className={styles.infoCard}>
                <CardContent>
                  <Box className={styles.cardHead}>
                    <h3>User reviews</h3>
                    <Link href="/">
                      See all
                      <Image
                        className={styles.icon}
                        width={20}
                        height={20}
                        alt="icon"
                        src={"/assets/svg/right-arrow.svg"}
                      ></Image>
                    </Link>
                  </Box>

                  <Box className={styles.reviewWrap}>
                    <Box className={styles.reviewLeft}>
                      <h2>4.0</h2>
                      <Rating value={4} precision={0.5} readOnly />
                      <Link href="/">All 16 reviews</Link>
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
              </Card>
            </Grid>
            <Grid size={{ md: 4, sm: 12 }} className={styles.right}>
              <Card className={styles.sellerCard}>
                <CardContent>
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Box className={styles.avatar}>
                      <Image
                        width={30}
                        height={30}
                        alt="seller"
                        src={"/assets/images/seller_pp.jpg"}
                      ></Image>
                    </Box>
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "6px",
                      }}
                    >
                      <Link href="/products/Water%20Filtration%20Systems/seller" className={styles.sellerName}>
                        <h3>PSG Pool Services</h3>
                      </Link>
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: "4px",
                        }}
                      >
                        <Box className={styles.verified}>
                          <Box className={styles.icon}>
                            <Image
                              width={12}
                              height={12}
                              alt="icon"
                              src={"/assets/svg/verify.svg"}
                            ></Image>
                          </Box>
                          Verified
                        </Box>
                        <Box className={styles.pro}>
                          <Box className={styles.icon}>
                            <Image
                              width={12}
                              height={12}
                              alt="icon"
                              src={"/assets/svg/crown_wh.svg"}
                            ></Image>
                          </Box>
                          VIP Best Seller
                        </Box>
                      </Box>
                    </Box>
                  </Stack>

                  <Box className={styles.contactBtns}>
                    <Button
                      variant="contained"
                      startIcon={<LocalPhoneIcon />}
                      fullWidth
                    >
                      (+32) 123 -**-**
                    </Button>
                    <Button
                      variant="contained"
                      startIcon={<WhatsAppIcon />}
                      fullWidth
                    >
                      WhatsApp
                    </Button>
                  </Box>

                  <Box className={styles.sellerInfo}>
                    <Box className={styles.infoRow}>
                      <span>User review:</span>
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                        }}
                      >
                        <Box className={styles.inlineRating}>
                          <Box className={styles.icon}>
                            <Image
                              width={12}
                              height={12}
                              alt="icon"
                              src={"/assets/svg/star 1.svg"}
                            ></Image>
                          </Box>
                          <span>4.8</span>
                        </Box>
                        <Box className={styles.inlineRating}>
                          <Box className={styles.icon}>
                            <Image
                              width={12}
                              height={12}
                              alt="icon"
                              src={"/assets/svg/comment.svg"}
                            ></Image>
                          </Box>
                          <span>3,112 Comments</span>
                        </Box>
                      </Box>
                    </Box>

                    <Box className={styles.infoRow}>
                      <span>Listing:</span>
                      <p>1245 Listing</p>
                    </Box>

                    <Box className={styles.infoRow}>
                      <span>Location:</span>
                      <Box className={styles.location}>
                        <Box className={styles.icon}>
                          <Image
                            width={12}
                            height={12}
                            alt="icon"
                            src={"/assets/svg/location.svg"}
                          ></Image>
                        </Box>
                        <p>Azerbaijan, Baku</p>
                      </Box>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
              <Box className={styles.sellerAds}>

                <p className={styles.label}>Promote your lising</p>

                <Link href={'/checkout?plan=3'} className={styles.adItem}>
                  <div className={styles.top}>
                    <div className={styles.icon}>
                      <img src="/assets/svg/vip2.svg" alt="Vip" />
                    </div>
                    <p className={styles.label}>VIP</p>
                    <span className={styles.expire}>Expires in 5 days</span>
                  </div>
                  <div className={styles.bottom}>
                    <p className={styles.desc}>Your listing appears at the top of search results and home page.</p>
                    <span>Active</span>
                  </div>
                </Link>

                <Link href={'/checkout?plan=1'} className={styles.adItem}>
                  <div className={styles.top}>
                    <div className={styles.icon}>
                      <img src="/assets/svg/boost.svg" alt="Vip" />
                    </div>
                    <p className={styles.label}>Boost Listing</p>
                    <span className={styles.expire}>$4.99 <span>/ boost</span></span>
                  </div>
                  <div className={styles.bottom}>
                    <p className={styles.desc}>Push your listing to the top instantly.</p>
                    <div className="img">
                      <img src="/assets/svg/plus.svg" alt="" />
                    </div>
                  </div>
                </Link>

                <Link href={'/checkout?plan=2'} className={styles.adItem}>
                  <div className={styles.top}>
                    <div className={styles.icon}>
                      <img src="/assets/svg/pin.svg" alt="Vip" />
                    </div>
                    <p className={styles.label}>Pin in Category</p>
                    <span className={styles.expire}>$2.99 <span>/ a day</span></span>
                  </div>
                  <div className={styles.bottom}>
                    <p className={styles.desc}>Pin your listing in its category.</p>
                    <div className="img">
                      <img src="/assets/svg/plus.svg" alt="" />
                    </div>
                  </div>
                </Link>

              </Box>
            </Grid>
          </Grid >
        </Box >
        
      </Box >
      
      <ReviewModal open={openReview} onClose={() => setopenReview(false)} />
      <ReportModal open={openReport} onClose={() => setopenReport(false)} />
    </>
  );
}
