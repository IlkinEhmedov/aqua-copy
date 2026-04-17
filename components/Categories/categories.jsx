"use client";
import { useEffect, useState } from "react";
import { Box, Fade, Paper } from "@mui/material";
import styles from "./categories.module.scss";
import Link from "next/link";
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';


export default function CategoriesMenu({ open, onClose }) {
    const [active, setActive] = useState(0);

    useEffect(() => {
        const root = document.getElementById("__next");

        if (open) {
            document.body.style.overflow = "hidden";
            document.documentElement.style.overflow = "hidden";

            if (root) root.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
            document.documentElement.style.overflow = "";

            if (root) root.style.overflow = "";
        }

        return () => {
            document.body.style.overflow = "";
            document.documentElement.style.overflow = "";
            if (root) root.style.overflow = "";
        };
    }, [open]);

    const categories = [
        {
            name: "Water filtration & treatment",
            groups: [
                {
                    title: "Water Filtration Systems",
                    items: [
                        "Sand Filtration Systems",
                        "Multi-Media Filters",
                        "Cartridge Filtration Systems",
                        "Bag Filters",
                        "Disc Filters",
                        "Screen Filters",
                        "Activated Carbon Filters",
                    ],
                },
                {
                    title: "Reverse Osmosis Systems (RO)",
                    items: [
                        "Residential RO Systems",
                        "Brackish Water RO Systems",
                        "Sea Water RO Systems (SWRO)",
                        "Compact RO Systems",
                        "RO Membranes",
                        "RO Pumps",
                    ],
                },
                {
                    title: "Ultrafiltration Systems (UF)",
                    items: [
                        "Hollow Fiber UF Systems",
                        "Pressurized UF Systems",
                        "UF Membranes",
                        "UF Spare Parts",
                    ],
                },
                {
                    title: "Microfiltration Systems (MF)",
                    items: [
                        "Microfiltration Membranes",
                        "Microfiltration Systems",
                    ],
                },
            ],
            icon: "/assets/svg/filter.svg",
        },
        {
            name: "Pool products",
            groups: [
                {
                    title: "Pool Equipment",
                    items: [
                        "Pumps",
                        "Filters",
                    ],
                },
            ],
            icon: "/assets/svg/pool.svg",
        },
        {
            name: "Pool chemicals",
            groups: [
                {
                    title: "Chemicals",
                    items: [
                        "Chlorine",
                        "Cleaning kits",
                    ],
                },
            ],
            icon: "/assets/svg/chemical.svg",
        },
        {
            name: "Spa & wellness",
            groups: [
                {
                    title: "Spa & Wellness Equipment",
                    items: [
                        "Massage systems",
                        "Sauna",
                    ],
                },
            ],
            icon: "/assets/svg/SPA.svg",
        },
    ];

    return (
        <Fade in={open} timeout={300} unmountOnExit>
            <Box className={styles.overlay} onClick={onClose}>
                <div className={styles.inner}>

                    {/* stop click inside menu */}
                    <Paper
                        className={styles.menu}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <Box className={styles.container}>

                            {/* LEFT */}
                            <Box className={styles.left}>
                                <p className={styles.title}>Categories</p>
                                <div className={styles.items}>
                                    {categories.map((cat, index) => (
                                        <div
                                            key={index}
                                            className={`${styles.item} ${active === index ? styles.active : ""
                                                }`}
                                            onClick={() => setActive(index)}
                                        >
                                            <div className={styles.img}>
                                                <img src={cat.icon} alt={cat.name} />
                                            </div>
                                            <span>{cat.name}</span>
                                            <Link className={styles.link} href={'/'}>View all</Link>
                                        </div>
                                    ))}
                                </div>
                            </Box>

                            {/* RIGHT */}
                            <Box className={styles.right}>
                                <div className={styles.top}>
                                    <div className={styles.title}>
                                        {categories[active].name}
                                        <span>12,457</span>
                                    </div>

                                    <Link href={'#'} className={styles.link}>
                                        <span>See all</span>
                                        <KeyboardArrowRightIcon />
                                    </Link>
                                </div>
                                <div className={styles.grid}>
                                    {categories[active].groups.map((group, i) => (
                                        <div key={i} className={styles.group}>
                                            <h4>{group.title}</h4>

                                            {group.items.map((item, j) => (
                                                <Link href={'#'} key={j}>{item}</Link>
                                            ))}
                                        </div>
                                    ))}
                                </div>
                            </Box>
                        </Box>
                    </Paper>
                </div>

            </Box>
        </Fade>
    );
}