"use client";
import CloseIcon from '@mui/icons-material/Close';
import {
    Box,
    Dialog,
    DialogContent,
    FormControl,
    IconButton,
    InputLabel,
    MenuItem,
    Select,
    Typography
} from '@mui/material';
import Image from 'next/image';
import { useRef, useState } from 'react';
import styles from "./style.module.scss"
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";


export default function UploadDocument({ open, onClose }) {
    const [file, setFile] = useState(null);
    const inputRef = useRef();
    const [documentType, setDocumentType] = useState("");

    const handleSelect = (e) => {
        const selectedFile = Array.from(e.target.files);
        setFile(selectedFile[0]);
        e.target.value = "";
    };

    console.log(file)

    return (
        <Dialog
            open={open}
            onClose={onClose}
            maxWidth="xs"
            fullWidth
            PaperProps={{
                sx: {
                    borderRadius: "40px",
                    overflow: "visible",
                    padding: "32px",
                    maxWidth: "514px"
                },
            }}
        >
            <DialogContent sx={{ padding: '0' }}>

                {/* Header */}
                <Box className={styles.modal_header} display="flex" flexDirection={'column'} gap="6px" fontFamily='var(--flex)' >
                    <p>Upload Document</p>
                    <span>Add documents for your business profile...</span>
                </Box>
                <Box className={styles.modal_body}>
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
                            Document type
                        </InputLabel>

                        <Select
                            value={documentType}
                            onChange={(e) => setDocumentType(e.target.value)}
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
                            <MenuItem value="products">documentType1</MenuItem>
                            <MenuItem value="services">documentType2</MenuItem>
                        </Select>
                    </FormControl>
                    <Box display="flex" gap={2} alignItems="center" flexWrap="wrap">
                        {file ?
                            (
                                // Preview List
                                <Box className={styles.file} style={{ justifyContent: "space-between" }}>
                                    <Box className={styles.left}>
                                        <Box className={styles.icon}>
                                            <img src={'/assets/svg/document.svg'} alt="document" />
                                        </Box>
                                        <span>{file.name}</span>
                                    </Box>
                                    <Box className={styles.left}>
                                        <label htmlFor="fileChange">
                                            <input
                                                id='fileChange'
                                                type="file"
                                                accept="image/*,video/mp4"
                                                multiple
                                                hidden
                                                onChange={handleSelect}
                                            />
                                            Change
                                        </label>
                                        <input
                                            ref={inputRef}
                                            type="file"
                                            accept="image/*,video/mp4"
                                            multiple
                                            hidden
                                            onChange={handleSelect}
                                        />
                                        <Box onClick={() => setFile(null)} className={styles.icon}>
                                            <img src={'/assets/svg/trash.svg'} alt="remove" />
                                        </Box>
                                    </Box>
                                </Box>
                            )
                            :
                            (
                                // Upload Box
                                <Box
                                    onClick={() => inputRef.current.click()}
                                    sx={{
                                        width: "100%",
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
                                        Drag & Drop or Upload
                                    </Typography>

                                    <Typography
                                        sx={{ fontFamily: "var(--flex)", fontWeight: "400" }}
                                        fontSize={12}
                                        color="#005BFE80"
                                    >
                                        .jpg or .pdf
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
                            )
                        }



                    </Box>
                </Box>
                <IconButton
                    sx={{
                        position: 'absolute',
                        top: "-10px",
                        right: "-10px",
                        width: "42px",
                        height: "42px",
                        borderRadius: "15px",
                        border: "1px solid #ECECEC",
                        background: "#F7F7F7",
                        padding: '6px',
                    }}
                    onClick={onClose}>
                    <CloseIcon />
                </IconButton>
            </DialogContent>
        </Dialog >

    );
}