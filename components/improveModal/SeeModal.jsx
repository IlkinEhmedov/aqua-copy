"use client";

import React, { useState } from "react";
import CloseIcon from "@mui/icons-material/Close";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import {
  Box,
  Button,
  Dialog,
  DialogContent,
  IconButton,
  Typography,
} from "@mui/material";
import Image from "next/image";

const initialLinks = [
  {
    id: 1,
    name: "Instagram",
    url: "https://www.instagram.com/",
    icon: "/assets/svg/insta.svg",
  },
  {
    id: 2,
    name: "Facebook",
    url: "https://www.Facebook.com/",
    icon: "/assets/svg/face.svg",
  },
];

export default function SeeModal({ open, onClose }) {
  const [links, setLinks] = useState(initialLinks);

  const handleDelete = (id) => {
    setLinks((prev) => prev.filter((item) => item.id !== id));
  };

  const handleCancel = () => {
    onClose?.();
  };

  const handleSave = () => {
    onClose?.();
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: "32px",
          overflow: "visible",
          p: "20px",
          boxShadow: "none",
        },
      }}
    >
      <DialogContent sx={{ p: 0 }}>
        <IconButton
          onClick={onClose}
          sx={{
            position: "absolute",
            top: "-12px",
            right: "-12px",
            width: 32,
            height: 32,
            borderRadius: "12px",
            background: "#F1F1F1",
            border: "1px solid #E9E9E9",
            "&:hover": {
              background: "#F1F1F1",
            },
          }}
        >
          <CloseIcon sx={{ fontSize: 18, color: "#666" }} />
        </IconButton>

        <Typography
          sx={{
            fontFamily: "var(--flex)",
            fontSize: 22,
            fontWeight: 500,
            color: "#222",
            lineHeight: 1.2,
            mb: 0.5,
          }}
        >
          Social media links
        </Typography>

        <Typography
          sx={{
            fontFamily: "var(--flex)",
            fontSize: 15,
            fontWeight: 400,
            color: "#22222280",
            mb: 2,
          }}
        >
          Add links so customers can verify your business
        </Typography>

        <Box
          sx={{
            height: "1px",
            background: "#2222221A",
            mb: 2,
          }}
        />

        <Box
          sx={{
            background: "#F7F7F7",
            borderRadius: "16px",
            p: "14px",
            minHeight: "160px",
          }}
        >
          <Typography
            sx={{
              fontFamily: "var(--flex)",
              fontSize: 13,
              fontWeight: 400,
              color: "#22222280",
              mb: 1.5,
            }}
          >
            Your links
          </Typography>

          {links.length > 0 ? (
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 1.5,
              }}
            >
              {links.map((item) => (
                <Box
                  key={item.id}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 1,
                    bgcolor: "#fff",
                    padding: "12px 10px",
                    borderRadius: "12px",
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      minWidth: 0,
                    }}
                  >
                    <Box
                      sx={{
                        width: 36,
                        height: 36,
                        borderRadius: "10px",
                        bgcolor: "#F4F4F4",
                        padding: "5px",
                      }}
                    >
                      <Image
                        src={item.icon}
                        alt={item.name}
                        width={28}
                        height={28}
                      />
                    </Box>

                    <Box sx={{ minWidth: 0 }}>
                      <Typography
                        sx={{
                          fontFamily: "var(--flex)",
                          fontSize: 13,
                          fontWeight: 400,
                          color: "#22222280",
                          lineHeight: 1.2,
                        }}
                      >
                        {item.name}
                      </Typography>

                      <Typography
                        sx={{
                          fontFamily: "var(--flex)",
                          fontSize: 15,
                          fontWeight: 400,
                          color: "#222",
                          lineHeight: 1.3,
                          wordBreak: "break-all",
                        }}
                      >
                        {item.url}
                      </Typography>
                    </Box>
                  </Box>

                  <IconButton
                    onClick={() => handleDelete(item.id)}
                    sx={{
                      width: "32px",
                      height: "32px",
                      flexShrink: 0,
                      color: "#FF7A66",
                    }}
                  >
                    <Image
                      width={20}
                      height={20}
                      alt="trash"
                      src="/assets/svg/trash2.svg"
                    />
                  </IconButton>
                </Box>
              ))}
            </Box>
          ) : (
            <Box
              sx={{
                height: "110px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexDirection: "column",
                gap: 1,
              }}
            >
              <Box
                sx={{
                  width: "100px",
                }}
              >
                <Image
                  src="/assets/svg/empty.svg"
                  alt="empty"
                  width={90}
                  height={70}
                />
              </Box>
              <Typography
                sx={{
                  fontFamily: "var(--flex)",
                  fontSize: 13,
                  fontWeight: 400,
                  color: "#22222280",
                }}
              >
                You don’t have any links yet.
              </Typography>
            </Box>
          )}
        </Box>

        <Box sx={{ display: "flex", gap: 1.5, mt: 2 }}>
          <Button
            fullWidth
            onClick={handleCancel}
            sx={{
              height: 44,
              borderRadius: "14px",
              textTransform: "none",
              fontFamily: "var(--flex)",
              fontSize: 14,
              fontWeight: 500,
              color: "#005BFE",
              background: "#F7F7F7",
              boxShadow: "none",
            }}
          >
            Cancel
          </Button>

          <Button
            fullWidth
            onClick={handleSave}
            variant="contained"
            sx={{
              height: 44,
              borderRadius: "14px",
              textTransform: "none",
              fontFamily: "var(--flex)",
              fontSize: 14,
              fontWeight: 500,
              color: "#fff",
              background: "#005BFE",
              boxShadow: "none",
              "&:hover": {
                boxShadow: "none",
                background: "#005BFE",
              },
            }}
          >
            Save
          </Button>
        </Box>
      </DialogContent>
    </Dialog>
  );
}
