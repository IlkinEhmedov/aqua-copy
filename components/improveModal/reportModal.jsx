"use client";

import CloseIcon from "@mui/icons-material/Close";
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
import { useState } from "react";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import styles from "./style.module.scss";
import { color, flex, fontFamily } from "@mui/system";

const reportReasons = [
  "Spam",
  "Wrong information",
  "Scam",
  "Duplicate",
  "Wrong category",
  "Not available",
  "Other",
];
export default function ReportModal({ open, onClose }) {
  const [subcategory, setSubcategory] = useState("");
  const [generatingOpen, setGeneratingOpen] = useState(false);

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
              bgcolor="#F5A373"
              padding="20px"
              borderRadius="32.45px"
            >
              <Box sx={{ width: "80px", height: "80px" }}>
                <Image
                  width={26}
                  height={26}
                  src={"/assets/svg/infoModal.svg"}
                  alt="improve ai icon"
                />
              </Box>
            </Box>
            <Typography fontFamily="var(--flex)" fontSize={24} fontWeight={600}>
              Report the listing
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
            color="#22222280"
            mt={1}
            mb={2}
            fontWeight={400}
            textAlign={"center"}
            fontFamily={"var(--flex)"}
          >
            Select the reason for the complaint and write an additional note.
            Your information will be investigated.
          </Typography>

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
                padding="6px 14px 6px 12px"
                alignItems={"center"}
                justifyContent={"space-between"}
                width={"100%"}
              >
                <FormControl fullWidth>
                  <Select
                    value={subcategory}
                    displayEmpty
                    IconComponent={KeyboardArrowDownIcon}
                    onChange={(e) => setSubcategory(e.target.value)}
                    renderValue={(selected) => {
                      if (!selected) {
                        return (
                          <span style={{ color: "#999" }}>
                            Reason for reporting
                          </span>
                        );
                      }
                      return selected;
                    }}
                    sx={{
                      background: "#f7f7f7",
                      borderRadius: "16px",
                      "& fieldset": {
                        border: "none",
                      },
                    }}
                  >
                    <MenuItem disabled value="">
                      Reason for reporting
                    </MenuItem>

                    {reportReasons.map((reason) => (
                      <MenuItem key={reason} value={reason}>
                        {reason}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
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
                placeholder="Describe the complaint"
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
