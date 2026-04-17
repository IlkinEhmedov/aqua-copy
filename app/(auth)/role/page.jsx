"use client";

import React, { useState } from "react";
import {
  Button,
  Typography,
  Box,
  Grid,
  Radio,
  FormControlLabel,
} from "@mui/material";
import AuthBanner from "@/components/AuthBanner/AuthBanner";
import styles from "./page.module.scss";

const Role = () => {
  const [selectedRole, setSelectedRole] = useState("buyer");

  const handleSubmit = () => {
    console.log("Selected role:", selectedRole);
  };

  return (
    <Grid container spacing={3} className={styles.loginArea}>
      <Grid size={{ md: 6, sm: 12 }}>
        <AuthBanner />
      </Grid>

      <Grid size={{ md: 6, sm: 12 }}>
        <Box className={styles.formArea}>
          <Typography className={styles.title}>
            I want to use AquaStores as
          </Typography>

          <Typography className={styles.subtitle}>
            Choose how you’d like to use AquaStores. You can update this later
            in your profile settings.
          </Typography>

          <Box className={styles.options}>
            <Box
              className={`${styles.option} ${
                selectedRole === "buyer" ? styles.active : ""
              }`}
              onClick={() => setSelectedRole("buyer")}
            >
              <FormControlLabel
                value="buyer"
                control={
                  <Radio
                    checked={selectedRole === "buyer"}
                    onChange={() => setSelectedRole("buyer")}
                    size="small"
                    sx={{
                      color: "#D9D9D9",
                      "&.Mui-checked": {
                        color: "#005BFE",
                      },
                    }}
                  />
                }
                label="Buyer"
                className={styles.radioLabel}
              />
            </Box>

            <Box
              className={`${styles.option} ${
                selectedRole === "seller" ? styles.active : ""
              }`}
              onClick={() => setSelectedRole("seller")}
            >
              <FormControlLabel
                value="seller"
                control={
                  <Radio
                    checked={selectedRole === "seller"}
                    onChange={() => setSelectedRole("seller")}
                    size="small"
                    sx={{
                      color: "#D9D9D9",
                      "&.Mui-checked": {
                        color: "#005BFE",
                      },
                    }}
                  />
                }
                label="Seller"
                className={styles.radioLabel}
              />
            </Box>
          </Box>

          <Button
            variant="contained"
            disabled={!selectedRole}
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

export default Role;