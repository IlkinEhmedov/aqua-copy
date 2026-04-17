'use client';

import CloseIcon from '@mui/icons-material/Close';
import {
    Box,
    Button,
    Dialog,
    DialogContent,
    IconButton,
    Radio,
    Typography
} from '@mui/material';
import Image from 'next/image';
import { useState } from 'react';
import styles from "./style.module.scss";



export default function ImproveModal({ open, onClose }) {
    const [selected, setSelected] = useState('professional');
    const [generatingOpen, setGeneratingOpen] = useState(false);


    const options = [
        {
            value: 'professional',
            title: 'Professional & clean',
            icon: '/assets/svg/1.svg',
            subtitle: 'Best for verified sellers and companies',
        },
        {
            value: 'short',
            title: 'Short & sales-focused',
            icon: '/assets/svg/2.svg',
            subtitle: 'Clear and direct for fast leads',
        },
        {
            value: 'technical',
            title: 'Technical / specifications',
            icon: '/assets/svg/3.svg',
            subtitle: 'Detailed and professional tone',
        },
    ];

    return (
        <>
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
                    <Box display="flex" justifyContent="center" alignItems="center">
                        <Box display="flex" alignItems='center' gap="10px" fontFamily='var(--flex)' fontWeight={500} fontSize={28}>
                            <Box sx={{ width: "26px", height: '26px' }} >
                                <Image width={26} height={26} src={'/assets/svg/shine.svg'} alt='improve ai icon' />
                            </Box>
                            <span>Improve description with AI</span>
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

                    <Typography fontSize={13} color="text.secondary" mt={1} mb={2} textAlign={'center'} fontFamily={'var(--flex)'}>
                        Choose how you want to improve your text
                    </Typography>

                    {/* Options */}
                    <Box display="flex" flexDirection="column" gap={1.5}>
                        {options.map((opt) => (
                            <Box
                                key={opt.value}
                                onClick={() => setSelected(opt.value)}
                                sx={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    border: '1px solid',
                                    borderColor:
                                        selected === opt.value ? '#005BFE14' : '#f7f7f7',
                                    borderRadius: "20px",
                                    p: 2,
                                    color: selected === opt.value ? "var(--primary)" : '#222222',
                                    fontFamily: "var(--flex)",
                                    cursor: 'pointer',
                                    bgcolor: selected === opt.value ? '#005BFE14' : '#F7F7F7',
                                }}
                            >
                                <Box display={'flex'} alignItems={'center'} gap={2}>
                                    <Box sx={{ width: "28px", height: "28px" }}>
                                        <Image width={28} height={28} src={opt.icon} alt='improve ai icon' />
                                    </Box>
                                    <Box >
                                        <Typography fontFamily="var(--flex)" fontSize={18} fontWeight={500}>{opt.title}</Typography>
                                        <Typography fontFamily="var(--flex)" fontSize={14} fontWeight={400}>
                                            {opt.subtitle}
                                        </Typography>
                                    </Box>
                                </Box>

                                <Radio checked={selected === opt.value} />
                            </Box>
                        ))}
                    </Box>

                    {/* Actions */}
                    <Box display="flex" gap={2} mt={3} fontFamily={'var(--flex)'}>
                        <Button
                            sx={{
                                fontWeight: "500",
                                fontSize: '15px',
                                borderRadius: '14px',
                                textTransform: "capitalize",
                                padding: "12px 16px",
                                border: "1px solid #F0F0F0",
                            }}
                            fullWidth
                            variant="outlined"
                            onClick={onClose}
                        >
                            Cancel
                        </Button>
                        <Button
                            sx={{
                                fontWeight: "500",
                                fontSize: '15px',
                                borderRadius: '14px',
                                textTransform: "capitalize",
                                padding: "12px 16px"
                            }}
                            fullWidth
                            variant="contained"
                            onClick={() => {
                                onClose()
                                setGeneratingOpen(true)
                            }}
                        >
                            Generate
                        </Button>
                    </Box>
                </DialogContent>
            </Dialog>

            {/* Generatin Modal */}
            <Dialog
                open={generatingOpen}
                onClose={() => setGeneratingOpen(false)}
                maxWidth="xs"
                fullWidth
                PaperProps={{
                    sx: {
                        borderRadius: "40px",
                        overflow: "visible",
                        padding: "32px",
                        maxWidth: "514px"
                    },
                }}>
                <DialogContent sx={{ padding: '0', display: 'flex', flexDirection: "column", gap: '24px' }}>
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
                        onClick={() => setGeneratingOpen(false)}>
                        <CloseIcon />
                    </IconButton>

                    {/* Generating Box */}
                    <Box
                        sx={{
                            background: "#F9F9F9",
                            borderRadius: '14px',
                            textAlign: "center",
                            padding: "18px 22px",
                            border: "1px solid #F0F0F0",
                            display: "flex",
                            flexDirection: "column",
                            height: "143px",
                            alignItems: "center",
                            justifyContent: "flex-start",
                            gap: '16px',
                            position: "relative"
                        }}
                        fullWidth>
                        <Typography
                            sx={{
                                fontFamily: "var(--flex)",
                                fontWeight: 500,
                                fontSize: "28px",
                                background: "linear-gradient(90deg, #A91FE8 0%, #FE488F 46.15%, #FF4856 100%)",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                            }}
                        >
                            Generating...
                        </Typography>

                        {/* Progress */}
                        <Box className={styles.progress}>
                            <span></span>
                            <span></span>
                            <span></span>
                        </Box>

                    </Box>
                    {/* Cance button */}
                    <Button
                        sx={{
                            fontFamily: "var(--flex)",
                            fontWeight: "500",
                            fontSize: '15px',
                            color: '#005BFE',
                            background: "#F9F9F9",
                            borderRadius: '14px',
                            textTransform: "capitalize",
                            padding: "12px 16px",
                            border: "1px solid #F0F0F0",
                        }}
                        fullWidth
                        variant="outlined"
                        onClick={() => setGeneratingOpen(false)}>Cancel</Button>
                </DialogContent>
            </Dialog>
        </>

    );
}