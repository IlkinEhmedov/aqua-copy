"use client"
import { Box } from '@mui/material'
import Image from 'next/image'
import Link from 'next/link'
import { Autoplay, Navigation } from 'swiper/modules'
import styles from "./hero.module.scss"
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function Hero() {
    return (
        <Box className={styles.hero}>
            <Swiper
                modules={[Navigation, Autoplay]}
                slidesPerView={1}
                speed={1200}
                spaceBetween={20}
                autoplay={{ delay: 8000 }}
                pagination={{ clickable: true }}
                navigation
                className={styles.heroSlideLeft}
            >
                <SwiperSlide>
                    <Box className={styles.img}>
                        {/* size: auto x 620px */}
                        <Image width={500} height={620} src={'/assets/images/hero.png'} alt='Hero Image' />
                    </Box>
                    <Box className={styles.content}>
                        <h1>The Global B2B Marketplace for
                            Pools, Spa & Water Technologies</h1>
                        <span>Find resource, consmnites and products and ewerting opportunities.</span>
                        <Box className={styles.actions}>
                            <Link href="/products" className={styles.link}>See all products</Link>
                            <Link href="" className={styles.link}>Find suppliers</Link>
                        </Box>
                    </Box>
                </SwiperSlide>
                <SwiperSlide>
                    <Box className={styles.img}>
                        {/* size: auto x 620px */}
                        <Image width={500} height={620} src={'/assets/images/hero.png'} alt='Hero Image' />
                    </Box>
                    <Box className={styles.content}>
                        <h1>The Global B2B Marketplace for
                            Pools, Spa & Water Technologies</h1>
                        <span>Find resource, consmnites and products and ewerting opportunities.</span>
                        <Box className={styles.actions}>
                            <Link href="/products" className={styles.link}>See all products</Link>
                            <Link href="" className={styles.link}>Find suppliers</Link>
                        </Box>
                    </Box>
                </SwiperSlide>
                <SwiperSlide>
                    <Box className={styles.img}>
                        {/* size: auto x 620px */}
                        <Image width={500} height={620} src={'/assets/images/hero.png'} alt='Hero Image' />
                    </Box>
                    <Box className={styles.content}>
                        <h1>The Global B2B Marketplace for
                            Pools, Spa & Water Technologies</h1>
                        <span>Find resource, consmnites and products and ewerting opportunities.</span>
                        <Box className={styles.actions}>
                            <Link href="/products" className={styles.link}>See all products</Link>
                            <Link href="" className={styles.link}>Find suppliers</Link>
                        </Box>
                    </Box>
                </SwiperSlide>
            </Swiper>
        </Box>
    )
}
