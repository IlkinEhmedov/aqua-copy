"use client";

import React, { useState } from "react";
import CloseIcon from "@mui/icons-material/Close";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import {
  Box,
  Button,
  Dialog,
  DialogContent,
  FormControl,
  IconButton,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import Image from "next/image";

export default function AddModal({ open, onClose, onAdd }) {
  const [platform, setPlatform] = useState("facebook");
  const [url, setUrl] = useState("https://www.facebook.com/");
  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: "32px",
          overflow: "visible",
          padding: "28px",
        },
      }}
    >
      <DialogContent sx={{ padding: 0 }}>
        <IconButton
          onClick={onClose}
          sx={{
            position: "absolute",
            top: "-14px",
            right: "-14px",
            width: "40px",
            height: "40px",
            borderRadius: "14px",
            background: "#F1F1F1",
            border: "1px solid #E9E9E9",
            "&:hover": {
              background: "#F1F1F1",
            },
          }}
        >
          <CloseIcon sx={{ color: "#666" }} />
        </IconButton>

        <Typography
          sx={{
            fontFamily: "var(--flex)",
            fontSize: "18px",
            fontWeight: 600,
            color: "#222",
            mb: "4px",
          }}
        >
          Add social media links
        </Typography>

        <Typography
          sx={{
            fontFamily: "var(--flex)",
            fontSize: "14px",
            fontWeight: 400,
            color: "#22222280",
            mb: "16px",
          }}
        >
          Add links so customers can verify your business
        </Typography>

        <Box
          sx={{
            height: "1px",
            background: "#22222214",
            mb: "20px",
          }}
        />

        <Box sx={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <Box sx={{ position: "relative" }}>
            <Box
              sx={{
                width: "28px",
                position: "absolute",
                left: "12px",
                top: "50%",
                transform: "translateY(-50%)",
                zIndex: 2,
              }}
            >
              <Image
                src={
                  platform === "facebook"
                    ? "/assets/svg/face.svg"
                    : platform === "instagram"
                      ? "/assets/svg/insta.svg"
                      : "/assets/svg/face.svg"
                }
                alt="platform"
                width={24}
                height={24}
              />
            </Box>

            <FormControl
              fullWidth
              sx={{
                "& .MuiInputLabel-root": {
                  transform: "translate(14px, 16px) scale(1)",
                  paddingLeft: "34px",
                  transition: "all 0.2s ease",
                  fontFamily: "var(--flex)",
                },
                "& .MuiInputLabel-root.Mui-focused, & .MuiInputLabel-root.MuiInputLabel-shrink":
                  {
                    transform: "translate(14px, 0px) scale(0.75)",
                    color: "#22222280",
                    fontFamily: "var(--flex)",
                    paddingLeft: "42px",
                  },
              }}
            >
              <InputLabel>Platform</InputLabel>

              <Select
                value={platform}
                onChange={(e) => setPlatform(e.target.value)}
                IconComponent={KeyboardArrowDownIcon}
                MenuProps={{
                  disableScrollLock: true,
                  PaperProps: {
                    sx: {
                      mt: "6px",
                      borderRadius: "14px",
                      boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
                      "& .MuiMenuItem-root": {
                        fontFamily: "var(--flex)",
                        fontSize: "14px",
                        padding: "10px 14px",
                      },
                    },
                  },
                }}
                sx={{
                  background: "#F7F7F7",
                  borderRadius: "16px",
                  fontFamily: "var(--flex)",
                  "& fieldset": {
                    border: "none",
                  },
                  "& .MuiSelect-select": {
                    paddingLeft: "45px",
                    fontFamily: "var(--flex)",
                    color: "#222",
                  },
                }}
              >
                <MenuItem value="facebook">Facebook</MenuItem>
                <MenuItem value="instagram">Instagram</MenuItem>
                <MenuItem value="linkedin">LinkedIn</MenuItem>
                <MenuItem value="website">Website</MenuItem>
              </Select>
            </FormControl>
          </Box>

          <Box sx={{ position: "relative" }}>
            <TextField
              fullWidth
              label="URL link"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              variant="outlined"
              sx={{
                background: "#F7F7F7",
                borderRadius: "16px",
                color: "#222222",
                "& .MuiOutlinedInput-root": {
                  "& fieldset": {
                    border: "none",
                    fontFamily: "var(--flex)",
                    color: "#222222",
                  },
                  "& .MuiOutlinedInput-input": {
                    color: "#222222CC",
                    fontFamily: "var(--flex)",
                  },
                },
                "& .MuiInputLabel-root": {
                  fontFamily: "var(--flex)",
                  transform: "translate(14px, 16px) scale(1)",
                },
                "& .MuiInputLabel-root.Mui-focused, & .MuiInputLabel-root.MuiInputLabel-shrink":
                  {
                    transform: "translate(14px, 1px) scale(0.75)",
                    color: "#22222280",
                  },
              }}
            />
          </Box>
        </Box>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 1.5,
            mt: 3,
          }}
        >
          <Button
            onClick={onClose}
            fullWidth
            sx={{
              height: "44px",
              borderRadius: "14px",
              textTransform: "none",
              fontFamily: "var(--flex)",
              fontSize: "14px",
              fontWeight: 500,
              color: "#005BFE",
              background: "#F7F7F7",
              boxShadow: "none",
            }}
          >
            Cancel
          </Button>

          <Button
            onClick={onAdd}
            fullWidth
            variant="contained"
            sx={{
              height: "44px",
              borderRadius: "14px",
              textTransform: "none",
              fontFamily: "var(--flex)",
              fontSize: "14px",
              fontWeight: 500,
              color: "#fff",
              background: "#005BFE",
              boxShadow: "none",
              "&:hover": {
                background: "#005BFE",
                boxShadow: "none",
              },
            }}
          >
            Add
          </Button>
        </Box>
      </DialogContent>
    </Dialog>
  );
}
