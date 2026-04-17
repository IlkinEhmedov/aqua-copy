"use client";

import React from "react";
import CloseIcon from "@mui/icons-material/Close";
import ReceiptLongRoundedIcon from "@mui/icons-material/ReceiptLongRounded";
import {
  Box,
  Button,
  Dialog,
  DialogContent,
  IconButton,
  Typography,
} from "@mui/material";
import Image from "next/image";

export default function PaymentModal({ open, onClose, payment }) {
  const details = payment
    ? {
        serviceType: payment.title,
        listingName: payment.title,
        paymentMethod: payment.provider,
        dateTime: payment.date,
        transactionId: "TXN-" + payment.id + "XYZ",
        amount: `$${payment.amount}.00 USD`,
      }
    : {};

  const rows = [
    { label: "Service type:", value: details.serviceType },
    { label: "Listing Name:", value: details.listingName },
    { label: "Payment Method:", value: details.paymentMethod },
    { label: "Date & Time:", value: details.dateTime },
    { label: "Transaction ID:", value: details.transactionId },
    { label: "Amount:", value: details.amount, highlight: true },
  ];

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
          p: "22px",
        },
      }}
    >
      <DialogContent sx={{ p: 0 }}>
        <IconButton
          onClick={onClose}
          sx={{
            position: "absolute",
            top: "-14px",
            right: "-14px",
            width: "36px",
            height: "36px",
            borderRadius: "14px",
            background: "#F1F1F1",
            border: "1px solid #E9E9E9",
            "&:hover": {
              background: "#F1F1F1",
            },
          }}
        >
          <CloseIcon sx={{ color: "#666", fontSize: 20 }} />
        </IconButton>

        <Box
          sx={{
            display: "flex",
            alignItems: "flex-start",
            gap: "12px",
            mb: 2,
          }}
        >
          <Box
            sx={{
              width: 40,
              height: 40,
              borderRadius: "14px",
              background: "linear-gradient(180deg, #4A8CFF 0%, #005BFE 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              padding: "8px",
            }}
          >
            <Image
              src="/assets/svg/receipt.svg"
              alt="logo"
              width={20}
              height={20}
            />
          </Box>

          <Box>
            <Typography
              sx={{
                fontFamily: "var(--flex)",
                fontSize: "22px",
                fontWeight: 500,
                color: "#222",
                lineHeight: 1.2,
                mb: "4px",
              }}
            >
              Payment Details
            </Typography>

            <Typography
              sx={{
                fontFamily: "var(--flex)",
                fontSize: "15px",
                fontWeight: 400,
                color: "#22222280",
                lineHeight: 1.4,
              }}
            >
              Choose how you want to improve your text
            </Typography>
          </Box>
        </Box>

        <Box
          sx={{
            height: "1px",
            background: "#22222214",
            mb: "18px",
          }}
        />

        <Box
          sx={{
            border: "1px solid #22222214",
            borderRadius: "18px",
            overflow: "hidden",
            background: "#fff",
          }}
        >
          {rows.map((item, index) => (
            <Box
              key={item.label}
              sx={{
                display: "grid",
                gridTemplateColumns: "140px 1fr",
                gap: "14px",
                alignItems: "start",
                padding: "14px 16px",
                borderBottom:
                  index !== rows.length - 1 ? "1px solid #22222214" : "none",
              }}
            >
              <Typography
                sx={{
                  fontFamily: "var(--flex)",
                  fontSize: "15px",
                  fontWeight: 400,
                  color: "#222222B2",
                }}
              >
                {item.label}
              </Typography>

              <Typography
                sx={{
                  fontFamily: "var(--flex)",
                  fontSize: "15px",
                  fontWeight: item.highlight ? 600 : 400,
                  color: item.highlight ? "#005BFE" : "#222",
                  textAlign: "right",
                  lineHeight: 1.35,
                  wordBreak: "break-word",
                }}
              >
                {item.value}
              </Typography>
            </Box>
          ))}
        </Box>

        <Button
          fullWidth
          sx={{
            mt: 2,
            height: "44px",
            borderRadius: "14px",
            textTransform: "none",
            fontFamily: "var(--flex)",
            fontSize: "16px",
            fontWeight: 500,
            color: "#005BFE",
            background: "#F7F7F7",
            boxShadow: "none",
            "&:hover": {
              background: "#F7F7F7",
              boxShadow: "none",
            },
          }}
        >
          <Box
            sx={{
              width: "24px",
              height: "24px",
              marginRight: "5px",
            }}
          >
            <Image
              src="/assets/svg/uploadd.svg"
              alt="logo"
              width={20}
              height={20}
            />
          </Box>
          Download Receipt
        </Button>
      </DialogContent>
    </Dialog>
  );
}
