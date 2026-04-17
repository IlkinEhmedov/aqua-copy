"use client";

import React, { useState } from "react";
import {
  Box,
  Button,
  Grid,
  MenuItem,
  Select,
  TextField,
  Typography,
  Radio,
  Checkbox,
  FormControlLabel,
} from "@mui/material";
import AuthBanner from "@/components/AuthBanner/AuthBanner";
import styles from "./page.module.scss";

const sellerOptions = [
  "Distribution",
  "Manufacturer",
  "Retailer",
  "Contractor / Service",
  "Wholesaler",
  "Supplier",
];

const locations = [
  "Azerbaijan",
  "Turkey",
  "United Arab Emirates",
  "Germany",
  "United States",
];

const AuthProfile = () => {
  const [fullName, setFullName] = useState("");
  const [location, setLocation] = useState("");
  const [offerType, setOfferType] = useState("product");
  const [sellerTypes, setSellerTypes] = useState(["Distribution"]);

  const handleSellerTypeChange = (item) => {
    setSellerTypes((prev) =>
      prev.includes(item)
        ? prev.filter((type) => type !== item)
        : [...prev, item],
    );
  };

  const handleSubmit = () => {
    const payload = {
      fullName,
      location,
      offerType,
      sellerTypes,
    };

    console.log("Profile data:", payload);
  };

  const isDisabled =
    !fullName.trim() || !location || !offerType || sellerTypes.length === 0;

  return (
    <Grid container spacing={3} className={styles.loginArea}>
      <Grid size={{ md: 6, sm: 12 }}>
        <AuthBanner />
      </Grid>

      <Grid size={{ md: 6, sm: 12 }}>
        <Box className={styles.formArea}>
          <Typography className={styles.title}>
            Complete your profile
          </Typography>

          <Typography className={styles.subtitle}>
            Enter your name and location to see products and services available
            in your region.
          </Typography>

          <Box className={styles.formGroup}>
            <TextField
              fullWidth
              placeholder="Enter your full name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              variant="outlined"
              className={styles.input}
            />

            <Select
              fullWidth
              displayEmpty
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className={styles.select}
              renderValue={(selected) => {
                if (!selected) {
                  return (
                    <span className={styles.placeholder}>
                      Select your location
                    </span>
                  );
                }
                return selected;
              }}
              sx={{
                background: "#fff",
                borderRadius: "12px",
                fontFamily: "var(--flex)",
                padding: "14px 0",

                "& .MuiSelect-select": {
                  fontSize: "15px",
                  display: "flex",
                  alignItems: "center",
                },

                "& fieldset": {
                  border: "none",
                },
              }}
            >
              {locations.map((item) => (
                <MenuItem
                  key={item}
                  value={item}
                  sx={{
                    fontFamily: "var(--flex)",
                    fontSize: "14px",
                  }}
                >
                  {item}
                </MenuItem>
              ))}
            </Select>
          </Box>

          <Box className={styles.cardBox}>
            <Typography className={styles.cardTitle}>
              What do you offer?
            </Typography>

            <Box className={styles.optionRow}>
              {["product", "service", "both"].map((item) => (
                <Box
                  key={item}
                  className={`${styles.optionItem} ${
                    offerType === item ? styles.activeOption : ""
                  }`}
                  onClick={() => setOfferType(item)}
                >
                  <span className={styles.optionText}>
                    {item.charAt(0).toUpperCase() + item.slice(1)}
                  </span>

                  <Radio
                    checked={offerType === item}
                    onChange={() => setOfferType(item)}
                    size="small"
                    sx={{
                      p: 0,
                      color: "#D9D9D9",
                      "&.Mui-checked": {
                        color: "#005BFE",
                      },
                    }}
                  />
                </Box>
              ))}
            </Box>
          </Box>

          <Box className={styles.cardBox}>
            <Typography className={styles.cardTitle}>
              What type of seller are you?
            </Typography>

            <Typography className={styles.cardSubtitle}>
              Select one or more options that describe your business
            </Typography>

            <Box className={styles.checkboxGrid}>
              {sellerOptions.map((item) => (
                <Box
                  key={item}
                  className={`${styles.checkItem} ${
                    sellerTypes.includes(item) ? styles.activeCheck : ""
                  }`}
                  onClick={() => handleSellerTypeChange(item)}
                >
                  <span className={styles.checkText}>{item}</span>

                  <Checkbox
                    checked={sellerTypes.includes(item)}
                    onChange={() => handleSellerTypeChange(item)}
                    size="small"
                    sx={{
                      p: 0,
                      color: "#D9D9D9",
                      borderRadius: "5.4px",
                      "&.Mui-checked": {
                        color: "#005BFE",
                      },
                    }}
                  />
                </Box>
              ))}
            </Box>
          </Box>

          <Button
            variant="contained"
            disabled={isDisabled}
            onClick={handleSubmit}
            className={styles.continueBtn}
          >
            Continue
          </Button>
        </Box>
      </Grid>
    </Grid>
  );
};

export default AuthProfile;
