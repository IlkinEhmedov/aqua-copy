"use client";

import React, { useRef, useState } from "react";
import styles from "./page.module.scss";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import CloseIcon from "@mui/icons-material/Close";
import Image from "next/image";
import {
    Box,
    Button,
    Typography,
    TextField,
    MenuItem,
    Select,
    FormControl,
    InputLabel,
    FormControlLabel,
    Checkbox,
    Input,
    IconButton
} from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { CheckBox } from "@mui/icons-material";
import ImproveModal from "@/components/improveModal/improveModal";

export default function NewListing() {
    const [value, setValue] = useState("");
    const [type, setType] = useState("");
    const [category, setCategory] = useState("");
    const [subcategory, setSubcategory] = useState("");
    const [product, setProduct] = useState("");
    const [country, setCountry] = useState("");
    const [city, setCity] = useState("");
    const [showPhone, setShowPhone] = useState(false);
    const [allowWhatsapp, setAllowWhatsapp] = useState(true);
    const [file, setFile] = useState([]);
    const [open, setOpen] = useState(false);
    const inputRef = useRef();
    const maxLength = 120;

    const handleSelect = (e) => {
        const selectedFiles = Array.from(e.target.files);

        const newFiles = selectedFiles.map((f) => ({
            file: f,
            preview: URL.createObjectURL(f),
            rotation: 0, // ✅ add this
        }));

        setFile((prev) => [...prev, ...newFiles]);
        e.target.value = "";
    };

    const handleRotate = (index, direction) => {
        setFile((prev) =>
            prev.map((item, i) => {
                if (i === index) {
                    return {
                        ...item,
                        rotation:
                            direction === "left"
                                ? item.rotation - 90
                                : item.rotation + 90,
                    };
                }
                return item;
            })
        );
    };

    const handleRemove = (index) => {
        setFile((prev) => prev.filter((_, i) => i !== index));
    };
    return (
        <>
            <Box className={styles.NewListing}>
                {/* TOP */}
                <Box className={styles.top}>
                    <Box className={styles.left}>
                        <Box className={styles.icon}>
                            <Image
                                width={42}
                                height={42}
                                alt="list icon"
                                src={"/assets/svg/list.svg"}
                            />
                        </Box>
                        <h1>
                            New listing
                        </h1>
                    </Box>

                    <Button className={styles.reset} type="reset" variant="outlined" color="primary">
                        Clear
                    </Button>
                </Box>

                {/* FORM */}
                <Box className={styles.form}>

                    {/* 1 */}
                    <Box className={styles.card}>
                        <Typography className={styles.title}>
                            1. Choose listing type
                        </Typography>

                        <FormControl
                            fullWidth
                            sx={{
                                "& .MuiInputLabel-root": {
                                    transform: "translate(14px, 16px) scale(1)", // default vəziyyət
                                    transition: "all 0.2s ease",
                                },

                                "& .MuiInputLabel-root.Mui-focused, & .MuiInputLabel-root.MuiInputLabel-shrink":
                                {
                                    transform: "translate(14px, 0px) scale(0.75)",
                                    color: 'var(--black)'
                                },
                            }}
                        >
                            <InputLabel>
                                Type <span style={{ color: "red" }}>*</span>
                            </InputLabel>

                            <Select
                                value={type}
                                onChange={(e) => setType(e.target.value)}
                                displayEmpty
                                IconComponent={KeyboardArrowDownIcon}
                                MenuProps={{
                                    disableScrollLock: true,
                                }}
                                sx={{
                                    background: "#f7f7f7",
                                    borderRadius: "16px",
                                    "& fieldset": {
                                        border: "none",
                                    },
                                }}
                            >
                                <MenuItem value="products">Products</MenuItem>
                                <MenuItem value="services">Services</MenuItem>
                            </Select>
                        </FormControl>
                    </Box>

                    {/* 2 */}
                    <Box className={styles.card}>
                        <Typography className={styles.title}>
                            2. Choose product/service
                        </Typography>

                        <Box className={styles.grid}>
                            <FormControl
                                fullWidth
                                sx={{
                                    "& .MuiInputLabel-root": {
                                        transform: "translate(14px, 16px) scale(1)", // default vəziyyət
                                        transition: "all 0.2s ease",
                                    },

                                    "& .MuiInputLabel-root.Mui-focused, & .MuiInputLabel-root.MuiInputLabel-shrink":
                                    {
                                        transform: "translate(14px, 0px) scale(0.75)",
                                        color: 'var(--black)'
                                    },
                                }}
                            >
                                <InputLabel>
                                    Category <span style={{ color: "red" }}>*</span>
                                </InputLabel>

                                <Select
                                    value={subcategory}
                                    onChange={(e) => setSubcategory(e.target.value)}
                                    displayEmpty
                                    IconComponent={KeyboardArrowDownIcon}
                                    MenuProps={{
                                        disableScrollLock: true,
                                    }}
                                    sx={{
                                        background: "#f7f7f7",
                                        borderRadius: "16px",
                                        "& fieldset": {
                                            border: "none",
                                        },
                                    }}
                                >
                                    <MenuItem value="products">Category1</MenuItem>
                                    <MenuItem value="services">Category2</MenuItem>
                                </Select>
                            </FormControl>

                            <FormControl
                                fullWidth
                                sx={{
                                    "& .MuiInputLabel-root": {
                                        transform: "translate(14px, 16px) scale(1)", // default vəziyyət
                                        transition: "all 0.2s ease",
                                    },

                                    "& .MuiInputLabel-root.Mui-focused, & .MuiInputLabel-root.MuiInputLabel-shrink":
                                    {
                                        transform: "translate(14px, 0px) scale(0.75)",
                                        color: 'var(--black)'
                                    },
                                }}
                            >
                                <InputLabel>
                                    Subcategory <span style={{ color: "red" }}>*</span>
                                </InputLabel>

                                <Select
                                    value={category}
                                    onChange={(e) => setCategory(e.target.value)}
                                    displayEmpty
                                    IconComponent={KeyboardArrowDownIcon}
                                    MenuProps={{
                                        disableScrollLock: true,
                                    }}
                                    sx={{
                                        background: "#f7f7f7",
                                        borderRadius: "16px",
                                        "& fieldset": {
                                            border: "none",
                                        },
                                    }}
                                >
                                    <MenuItem value="products">Subcategory1</MenuItem>
                                    <MenuItem value="services">Subcategory2</MenuItem>
                                </Select>
                            </FormControl>

                            <FormControl
                                fullWidth
                                sx={{
                                    "& .MuiInputLabel-root": {
                                        transform: "translate(14px, 16px) scale(1)", // default vəziyyət
                                        transition: "all 0.2s ease",
                                    },

                                    "& .MuiInputLabel-root.Mui-focused, & .MuiInputLabel-root.MuiInputLabel-shrink":
                                    {
                                        transform: "translate(14px, 0px) scale(0.75)",
                                        color: 'var(--black)'
                                    },
                                }}
                            >
                                <InputLabel>
                                    Product <span style={{ color: "red" }}>*</span>
                                </InputLabel>

                                <Select
                                    value={product}
                                    onChange={(e) => setProduct(e.target.value)}
                                    displayEmpty
                                    IconComponent={KeyboardArrowDownIcon}
                                    MenuProps={{
                                        disableScrollLock: true,
                                    }}
                                    sx={{
                                        background: "#f7f7f7",
                                        borderRadius: "16px",
                                        "& fieldset": {
                                            border: "none",
                                        },
                                    }}
                                >
                                    <MenuItem value="products">Product1</MenuItem>
                                    <MenuItem value="services">Product2</MenuItem>
                                </Select>
                            </FormControl>
                        </Box>
                    </Box>

                    {/* 3 */}
                    <Box className={styles.card}>
                        <Typography className={styles.title}>
                            3. Where is this listing available?
                        </Typography>

                        <Box className={styles.row}>
                            <FormControl
                                fullWidth
                                sx={{
                                    "& .MuiInputLabel-root": {
                                        transform: "translate(14px, 16px) scale(1)", // default vəziyyət
                                        transition: "all 0.2s ease",
                                    },

                                    "& .MuiInputLabel-root.Mui-focused, & .MuiInputLabel-root.MuiInputLabel-shrink":
                                    {
                                        transform: "translate(14px, 0px) scale(0.75)",
                                        color: 'var(--black)'
                                    },
                                }}
                            >
                                <InputLabel>
                                    Country <span style={{ color: "red" }}>*</span>
                                </InputLabel>

                                <Select
                                    value={country}
                                    onChange={(e) => setCountry(e.target.value)}
                                    displayEmpty
                                    IconComponent={KeyboardArrowDownIcon}
                                    MenuProps={{
                                        disableScrollLock: true,
                                    }}
                                    sx={{
                                        background: "#f7f7f7",
                                        borderRadius: "16px",
                                        "& fieldset": {
                                            border: "none",
                                        },
                                    }}
                                >
                                    <MenuItem value="products">Country1</MenuItem>
                                    <MenuItem value="services">Country2</MenuItem>
                                </Select>
                            </FormControl>

                            <FormControl
                                fullWidth
                                sx={{
                                    "& .MuiInputLabel-root": {
                                        transform: "translate(14px, 16px) scale(1)", // default vəziyyət
                                        transition: "all 0.2s ease",
                                    },

                                    "& .MuiInputLabel-root.Mui-focused, & .MuiInputLabel-root.MuiInputLabel-shrink":
                                    {
                                        transform: "translate(14px, 0px) scale(0.75)",
                                        color: 'var(--black)'
                                    },
                                }}
                            >
                                <InputLabel>
                                    City <span style={{ color: "red" }}>*</span>
                                </InputLabel>

                                <Select
                                    value={city}
                                    onChange={(e) => setCity(e.target.value)}
                                    displayEmpty
                                    IconComponent={KeyboardArrowDownIcon}
                                    MenuProps={{
                                        disableScrollLock: true,
                                    }}
                                    sx={{
                                        background: "#f7f7f7",
                                        borderRadius: "16px",
                                        "& fieldset": {
                                            border: "none",
                                        },
                                    }}
                                >
                                    <MenuItem value="products">City1</MenuItem>
                                    <MenuItem value="services">City2</MenuItem>
                                </Select>
                            </FormControl>
                        </Box>
                    </Box>

                    {/* 4 */}
                    <Box className={styles.card}>
                        <Typography className={styles.title}>
                            4. Listing details
                        </Typography>

                        <Box className={styles.grid} >

                            <TextField
                                fullWidth
                                label={
                                    <>
                                        Type <span style={{ color: "red" }}>*</span>
                                    </>
                                }
                                variant="outlined"
                                sx={{
                                    background: "#f7f7f7",
                                    borderRadius: "16px",

                                    "& .MuiOutlinedInput-root": {
                                        "& fieldset": {
                                            border: "none",
                                        },
                                    },

                                    "& .MuiInputLabel-root": {
                                        transform: "translate(14px, 16px) scale(1)",
                                    },

                                    "& .MuiInputLabel-root.Mui-focused, & .MuiInputLabel-root.MuiInputLabel-shrink":
                                    {
                                        transform: "translate(14px, 1px) scale(0.75)",
                                        color: "var(--black)",
                                    },
                                }}

                            />
                            <Box sx={{ position: "relative" }}>
                                {/* Counter */}
                                <Typography
                                    sx={{
                                        position: "absolute",
                                        top: 10,
                                        right: 16,
                                        fontSize: "12px",
                                        color: "#9ca3af",
                                        zIndex: "10",
                                        fontFamily: "var(--flex)",
                                        fontWeight: "400"
                                    }}
                                >
                                    {value && value.length + "/"}{maxLength} symbols
                                </Typography>

                                <TextField
                                    fullWidth
                                    multiline
                                    rows={4}
                                    value={value}
                                    onChange={(e) => setValue(e.target.value)}
                                    label="Description"
                                    sx={{
                                        background: "#f7f7f7",
                                        borderRadius: "16px",

                                        "& .MuiOutlinedInput-root": {
                                            borderRadius: "16px",
                                            paddingTop: "20px", // label üçün boşluq

                                            "& fieldset": {
                                                border: "none",
                                            },
                                        },

                                        "& .MuiInputLabel-root": {
                                            transform: "translate(14px, 20px) scale(1)",
                                        },

                                        "& .MuiInputLabel-root.Mui-focused, & .MuiInputLabel-root.MuiInputLabel-shrink":
                                        {
                                            transform: "translate(14px, 6px) scale(0.75)",
                                            color: "var(--black)",
                                        },
                                    }}
                                />
                            </Box>
                            <Button
                                className={styles.improve}
                                onClick={() => setOpen(true)}
                            >
                                <span>Improve with AI</span>
                                <Image width={18} height={18} alt="Improve icon" src={'/assets/svg/improve.svg'} />
                            </Button>
                        </Box>

                    </Box>

                    {/* 5 */}
                    <Box className={styles.card}>
                        <Typography className={styles.title}>
                            5. Photos and videos of the product
                        </Typography>

                        <Box display="flex" gap={2} alignItems="center" flexWrap="wrap">
                            {/* Preview List */}
                            {file.map((item, index) => (
                                <Box key={index} position="relative">
                                    {item.file.type.startsWith("image") ? (
                                        <img
                                            src={item.preview}
                                            alt="preview"
                                            style={{
                                                width: 130,
                                                height: 130,
                                                objectFit: "contain",
                                                borderRadius: 12,
                                                transition: "all .3s ease",
                                                transform: `rotate(${item.rotation}deg)`,
                                                background: "#f7f7f7"
                                            }}
                                        />
                                    ) : (
                                        <video
                                            src={item.preview}
                                            width={120}
                                            height={120}
                                            style={{ borderRadius: 12, transform: `rotate(${item.rotation}deg)`, transition: "all .3s ease", }}
                                        />
                                    )}

                                    {/* Remove */}
                                    <IconButton
                                        onClick={() => handleRemove(index)}
                                        sx={{
                                            position: "absolute",
                                            top: 5,
                                            right: 5,
                                            background: "#fff",
                                            width: "32px",
                                            height: '32px',
                                            borderRadius: "9px",
                                            padding: "4px"
                                        }}
                                    >
                                        <Image
                                            width={28}
                                            height={28}
                                            alt="upload icon"
                                            src={"/assets/svg/remove.svg"}
                                        />
                                    </IconButton>

                                    {/* Rotate left */}
                                    <IconButton
                                        onClick={() => handleRotate(index, "left")}
                                        sx={{
                                            position: "absolute",
                                            bottom: 5,
                                            left: 5,
                                            background: "#fff",
                                            width: "32px",
                                            height: '32px',
                                            borderRadius: "9px",
                                            padding: "4px"
                                        }}
                                    >
                                        <Image
                                            width={28}
                                            height={28}
                                            alt="upload icon"
                                            src={"/assets/svg/rotate-left.svg"}
                                        />
                                    </IconButton>

                                    {/* Rotate right */}
                                    <IconButton
                                        onClick={() => handleRotate(index, "right")}
                                        sx={{
                                            position: "absolute",
                                            bottom: 5,
                                            right: 5,
                                            background: "#fff",
                                            transform: "rotateY(180deg)",
                                            width: "32px",
                                            height: '32px',
                                            borderRadius: "9px",
                                            padding: "4px"
                                        }}
                                    >
                                        <Image
                                            width={28}
                                            height={28}
                                            alt="upload icon"
                                            src={"/assets/svg/rotate-left.svg"}
                                        />
                                    </IconButton>
                                </Box>
                            ))}

                            {/* Upload Box */}
                            <Box
                                onClick={() => inputRef.current.click()}
                                sx={{
                                    width: file.length !== 0 ? 200 : "100%",
                                    height: 130,
                                    border: "2px dashed #005BFE66",
                                    borderRadius: "14px",
                                    background: "#F9FBFF",
                                    display: "flex",
                                    flexDirection: "column",
                                    justifyContent: "center",
                                    alignItems: "center",
                                    cursor: "pointer",
                                    textAlign: "center",
                                    color: "#005BFE",
                                }}
                            >
                                <Box sx={{ width: "28px", height: "28px" }}>
                                    <Image
                                        width={28}
                                        height={28}
                                        alt="upload icon"
                                        src={"/assets/svg/upload.svg"}
                                    />
                                </Box>

                                <Typography sx={{ fontFamily: "var(--flex)", fontWeight: "500" }} fontSize={14}>
                                    Add images or videos
                                </Typography>

                                <Typography
                                    sx={{ fontFamily: "var(--flex)", fontWeight: "400" }}
                                    fontSize={12}
                                    color="#005BFE80"
                                >
                                    .jpg or .mp4
                                </Typography>

                                <input
                                    ref={inputRef}
                                    type="file"
                                    accept="image/*,video/mp4"
                                    multiple
                                    hidden
                                    onChange={handleSelect}
                                />
                            </Box>
                        </Box>

                    </Box>

                    {/* 6 */}
                    <Box className={styles.card}>
                        <Typography className={styles.title}>
                            6. Price for the product
                        </Typography>

                        <TextField
                            fullWidth
                            label={
                                <>
                                    Enter price (USD) <span style={{ color: "red" }}>*</span>
                                </>
                            }
                            variant="outlined"
                            sx={{
                                background: "#f7f7f7",
                                borderRadius: "16px",

                                "& .MuiOutlinedInput-root": {
                                    "& fieldset": {
                                        border: "none",
                                    },
                                },

                                "& .MuiInputLabel-root": {
                                    transform: "translate(14px, 16px) scale(1)",
                                },

                                "& .MuiInputLabel-root.Mui-focused, & .MuiInputLabel-root.MuiInputLabel-shrink":
                                {
                                    transform: "translate(14px, 1px) scale(0.75)",
                                    color: "var(--black)",
                                },
                            }}

                        />
                    </Box>

                    {/* 7 */}
                    <Box className={styles.card}>

                        <Typography className={styles.title}>
                            7. Personal information
                        </Typography>

                        <Box className={styles.grid}>

                            <TextField
                                fullWidth
                                label={
                                    <>
                                        Full name <span style={{ color: "red" }}>*</span>
                                    </>
                                }
                                variant="outlined"
                                sx={{
                                    background: "#f7f7f7",
                                    borderRadius: "16px",

                                    "& .MuiOutlinedInput-root": {
                                        "& fieldset": {
                                            border: "none",
                                        },
                                    },

                                    "& .MuiInputLabel-root": {
                                        transform: "translate(14px, 16px) scale(1)",
                                    },

                                    "& .MuiInputLabel-root.Mui-focused, & .MuiInputLabel-root.MuiInputLabel-shrink":
                                    {
                                        transform: "translate(14px, 1px) scale(0.75)",
                                        color: "var(--black)",
                                    },
                                }}
                            />
                            <TextField
                                fullWidth
                                label={
                                    <>
                                        Email <span style={{ color: "red" }}>*</span>
                                    </>
                                }
                                variant="outlined"
                                sx={{
                                    background: "#f7f7f7",
                                    borderRadius: "16px",

                                    "& .MuiOutlinedInput-root": {
                                        "& fieldset": {
                                            border: "none",
                                        },
                                    },

                                    "& .MuiInputLabel-root": {
                                        transform: "translate(14px, 16px) scale(1)",
                                    },

                                    "& .MuiInputLabel-root.Mui-focused, & .MuiInputLabel-root.MuiInputLabel-shrink":
                                    {
                                        transform: "translate(14px, 1px) scale(0.75)",
                                        color: "var(--black)",
                                    },
                                }}
                            />
                            <TextField
                                fullWidth
                                label={
                                    <>
                                        Phone number <span style={{ color: "red" }}>*</span>
                                    </>
                                }
                                variant="outlined"
                                sx={{
                                    background: "#f7f7f7",
                                    borderRadius: "16px",

                                    "& .MuiOutlinedInput-root": {
                                        "& fieldset": {
                                            border: "none",
                                        },
                                    },

                                    "& .MuiInputLabel-root": {
                                        transform: "translate(14px, 16px) scale(1)",
                                    },

                                    "& .MuiInputLabel-root.Mui-focused, & .MuiInputLabel-root.MuiInputLabel-shrink":
                                    {
                                        transform: "translate(14px, 1px) scale(0.75)",
                                        color: "var(--black)",
                                    },
                                }}
                            />

                        </Box>
                        <Box className={styles.allows}>
                            <FormControlLabel
                                sx={{
                                    display: 'flex',
                                    gap: 1,
                                    "& span": {

                                        fontFamily: "var(--flex)",
                                        fontWeight: 400,
                                        color: '#222222CC'
                                    }
                                }}
                                control={
                                    <Checkbox
                                        sx={{
                                            padding: '0'
                                        }}
                                        checked={showPhone}
                                        onChange={(e) => setShowPhone(e.target.checked)}
                                    />
                                }
                                label="Show phone number"
                            />

                            <FormControlLabel
                                sx={{
                                    display: 'flex',
                                    gap: 1,
                                    "& span": {

                                        fontFamily: "var(--flex)",
                                        fontWeight: 400,
                                        color: '#222222CC'
                                    }
                                }}
                                control={
                                    <Checkbox
                                        sx={{
                                            padding: '0'
                                        }}
                                        checked={allowWhatsapp}
                                        onChange={(e) => setAllowWhatsapp(e.target.checked)}
                                    />
                                }
                                label="Allow WhatsApp contact"
                            />
                        </Box>

                    </Box>

                    {/* Submit */}
                    <Button type="submit" className={styles.submit}>Preview & submit</Button>

                </Box>
            </Box>
            <ImproveModal
                open={open}
                onClose={() => setOpen(false)}
            />
        </>

    );
}