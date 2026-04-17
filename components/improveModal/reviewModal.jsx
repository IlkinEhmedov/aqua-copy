"use client";

import CloseIcon from "@mui/icons-material/Close";
import {
  Box,
  Button,
  Dialog,
  DialogContent,
  IconButton,
  Rating,
  TextField,
  Typography,
} from "@mui/material";
import Image from "next/image";
import { useState } from "react";
import styles from "./style.module.scss";
import { color, flex, fontFamily } from "@mui/system";

export default function ReviewModal({ open, onClose }) {
  const [rating, setRating] = useState(0);
  const [selected, setSelected] = useState("professional");
  const [generatingOpen, setGeneratingOpen] = useState(false);

  const options = [
    {
      value: "professional",
      title: "Professional & clean",
      icon: "/assets/svg/1.svg",
      subtitle: "Best for verified sellers and companies",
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
            maxWidth: "514px",
          },
        }}
      >
        <DialogContent sx={{ padding: "0" }}>
          {/* Header */}
          <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            flexDirection="column"
            gap={"16px"}
          >
            <Box
              display="flex"
              alignItems="center"
              gap="10px"
              fontFamily="var(--flex)"
              fontWeight={500}
              fontSize={28}
              bgcolor="#005BFE1A"
              padding="20px"
              borderRadius="32.45px"
            >
              <Box sx={{ width: "80px", height: "80px" }}>
                <Image
                  width={26}
                  height={26}
                  src={"/assets/svg/message-circle.svg"}
                  alt="improve ai icon"
                />
              </Box>
            </Box>
            <Typography fontFamily="var(--flex)" fontSize={24} fontWeight={600}>
              Write a review
            </Typography>
          </Box>
          <IconButton
            sx={{
              position: "absolute",
              top: "-10px",
              right: "-10px",
              width: "42px",
              height: "42px",
              borderRadius: "15px",
              border: "1px solid #ECECEC",
              background: "#F7F7F7",
              padding: "6px",
            }}
            onClick={onClose}
          >
            <CloseIcon />
          </IconButton>

          <Typography
            fontSize={14}
            color="text.secondary"
            mt={1}
            mb={2}
            textAlign={"center"}
            fontFamily={"var(--flex)"}
          >
            You are writing a review to
            <span style={{ color: "#005BFE" }}> “PSG Pool Services”</span>
          </Typography>

          {/* Rating */}
          <Box display="flex" flexDirection="column" gap={2}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                borderRadius: "14px",
                bgcolor: "#F7F7F7",
                fontFamily: "var(--flex)",
              }}
            >
              <Box
                display={"flex"}
                padding="12px 14px 12px 12px"
                alignItems={"center"}
                justifyContent={"space-between"}
                width={"100%"}
              >
                <Typography
                  fontFamily="var(--flex)"
                  fontSize={15}
                  fontWeight={400}
                >
                  Add your rating
                </Typography>
                <Typography
                  fontFamily="var(--flex)"
                  fontSize={14}
                  fontWeight={400}
                  display={"flex"}
                  gap={"2px"}
                >
                  <Rating
                    value={rating}
                    onChange={(event, newValue) => {
                      setRating(newValue);
                    }}
                  />
                </Typography>
              </Box>
            </Box>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                borderRadius: "14px",
                bgcolor: "#F7F7F7",
                fontFamily: "var(--flex)",
                cursor: "pointer",
              }}
            >
              <TextField
                multiline
                rows={4}
                fullWidth
                placeholder="Write your review..."
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "12px",
                    bgcolor: "#F7F7F7",
                    fontFamily: "var(--flex)",
                    fontSize: "15px",
                  },
                  "& .MuiOutlinedInput-notchedOutline": {
                    border: "none",
                  },
                }}
              />
            </Box>
          </Box>

          {/* Actions */}
          <Box display="flex" gap={2} mt={3} fontFamily={"var(--flex)"}>
            <Button
              sx={{
                fontWeight: "500",
                fontSize: "15px",
                borderRadius: "14px",
                textTransform: "capitalize",
                padding: "12px 16px",
                bgcolor: "#005BFE",
              }}
              fullWidth
              variant="contained"
            >
              Send
            </Button>
          </Box>
        </DialogContent>
      </Dialog>
    </>
  );
}
