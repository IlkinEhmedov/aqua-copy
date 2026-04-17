"use client"
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { Button, MenuItem, Select, TextField } from '@mui/material';
import Link from 'next/link';
import { useState } from 'react';
import LanguageSwitcher from '../languageSwitcher';
import styles from "./navbar.module.scss";
import CategoriesMenu from '../Categories/categories';

export default function Navbar() {
    const [type, setType] = useState("service")
    const [open, setOpen] = useState(false);
    const handleToggle = () => setOpen((prev) => !prev);

    return (
        <nav className={styles.nav}>
            <div className={styles.inner}>
                <div className={styles.top}>
                    <Link href="/" className={styles.logo}>
                        <img src="/assets/svg/logo.svg" alt="logo" />
                    </Link>
                    <div className={styles.date}>
                        <div className={styles.icon}>
                            <img alt="location icon" src="/assets/svg/location.svg" />
                        </div>
                        <div>
                            <span>Your address</span>
                            <p>Azerbaijan, Baku</p>
                        </div>
                    </div>
                    <div className={styles.search}>
                        <Select
                            value={type}
                            onChange={(e) => setType(e.target.value)}
                            displayEmpty

                            IconComponent={KeyboardArrowDownIcon}
                            MenuProps={{
                                disableScrollLock: true,
                            }}
                            sx={{
                                background: "#fff",
                                color: "var(--primary)",
                                fontFamily: "var(--flex)",
                                fonweight: 500,
                                padding: "0",
                                marginRight: "10px",
                                width: "120px",
                                borderRadius: "16px",
                                "& fieldset": {
                                    borderColor: "#D2E5FD66",
                                    outline: "none",
                                },
                                "& .MuiSelect-select": {
                                    padding: "6px 12px",
                                },
                            }}
                        >
                            <MenuItem value="product">Product</MenuItem>
                            <MenuItem value="service">Service</MenuItem>
                        </Select>
                        <TextField
                            placeholder="Search..."
                            variant="outlined"
                            size="small"

                            sx={{
                                width: "85%",
                                "& .MuiOutlinedInput-root": {
                                    color: "#000000",
                                    borderRadius: "0",
                                    borderLeft: "1px solid #005BFE24",
                                    backgroundColor: "transparent",
                                    height: "100%",
                                    width: "100%",
                                    "& fieldset": {
                                        border: "none",
                                    },
                                    padding: "0",
                                    fontFamily: "var(--flex)",
                                },
                            }}
                        />
                        <div className={styles.searchIcon}>
                            <img src="/assets/svg/search-white.svg" alt="search icon" />
                        </div>
                    </div>
                    <Link href={'/notifications'} className={styles.iconLink}>
                        <div className={styles.not}>
                            <img src="/assets/svg/not.svg" alt="" />
                            <span className={styles.dot}></span>
                        </div>
                        <span>Notifications</span>
                    </Link>
                    <Link href={'/favorites'} className={styles.iconLink}>
                        <img src="/assets/svg/solar_heart-bold.svg" alt="" />
                        <span>Favorites</span>
                    </Link>
                    <LanguageSwitcher styles={styles} />
                    <Button className={styles.new}>
                        <Link href={'/new-listing'}>
                            <span>New listing</span>
                            <img src="/assets/svg/add-circle2.svg" alt="" />
                        </Link>
                    </Button>
                </div>
                <div className={styles.bottom}>
                    <div className={styles.left}>

                        {/* Button */}
                        <Button className={styles.category} onClick={() => setOpen((prev) => !prev)}>
                            <div className={styles.img}>
                                <img src="/assets/svg/category.svg" alt="" />
                            </div>
                            Categories
                        </Button>

                        <CategoriesMenu open={open} onClose={() => setOpen(false)} />


                        <div className={styles.items}>
                            <Link className={styles.item} href={'/'}  > <span>Water filtration & treatment</span> </Link>
                            <Link className={styles.item} href={'/'}> <span>Pool materials</span> </Link>
                            <Link className={styles.item} href={'/'}> <span>Pool chemicals</span> </Link>
                            <Link className={styles.item} href={'/'}> <span>Spa & wellness</span> </Link>
                        </div>
                    </div>
                    <div className={styles.right}>
                        <Link href={'/'} className={`${styles.link} ${styles.tenders}`}>
                            <div className={styles.img}><img src="/assets/svg/document-sketch.svg" alt="" /></div>
                            Tenders & RFQ
                        </Link>
                        <Link href={'/login'} className={`${styles.link} ${styles.signIn}`}> <span>Hello,</span> Sign in
                            <div className={styles.img}><img src="/assets/svg/profile-circle.svg" alt="" /></div>  </Link>
                        <Link href={'/dashboard'} className={`${styles.link} ${styles.account}`}> My account
                            <div className={styles.img}><img src="/assets/svg/user2.svg" alt="" /></div>  </Link>
                    </div>
                </div>
            </div>
        </nav>
    )
}
