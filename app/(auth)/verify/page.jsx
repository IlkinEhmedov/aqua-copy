"use client";

import React, { useEffect, useState } from "react";
import { MuiOtpInput } from "mui-one-time-password-input";
import { Button, Typography, Box, Grid } from "@mui/material";
import AuthBanner from "@/components/AuthBanner/AuthBanner";
import styles from "./page.module.scss";

const Verify = () => {
  const [value, setValue] = useState("");
  const [timeLeft, setTimeLeft] = useState(120);
  const [isActive, setIsActive] = useState(true);

  useEffect(() => {
    if (!isActive) return;

    if (timeLeft === 0) {
      setIsActive(false);
      return;
    }

    const interval = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timeLeft, isActive]);

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;

    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };

  const handleResend = () => {
    console.log("Resend code");

    setValue("");
    setTimeLeft(120);
    setIsActive(true);
  };

  const handleSubmit = () => {
    console.log("Code:", value);
  };

  return (
    <Grid container spacing={3} className={styles.loginArea}>
      <Grid size={{ md: 6, sm: 12 }}>
        <AuthBanner />
      </Grid>
      <Grid size={{ md: 6, sm: 12 }}>
        <Box className={styles.formArea}>
          <Typography variant="h5">Verify your email</Typography>

          <p>
            Sign up to post products or services and connect with customers in
            your area.
          </p>
          <Typography mt={2} className={styles.timer}>
            {isActive ? `${formatTime(timeLeft)}` : "Code expired"}
          </Typography>

          <MuiOtpInput
            value={value}
            onChange={setValue}
            length={6}
            sx={{
              display: "flex",
              gap: "12px",
            }}
            TextFieldsProps={{
              sx: {
                backgroundColor: "#fff",
                borderRadius: "12px",
                padding:"12px 0",
                fontFamily: "var(--flex)",

                "& .MuiOutlinedInput-root": {
                  borderRadius: "12px",
                  fontSize: "24px",
                  fontWeight: 500,
                  textAlign: "center",
                  color: "#005BFE",

                  "& fieldset": {
                    border: "none",
                  },
                },

                "& input": {
                  textAlign: "center",
                  padding: 0,
                },
              },
            }}
          />

          <Button
            onClick={handleResend}
            disabled={isActive}
            sx={{ mt: 1 }}
            className={styles.resendButton}
          >
            Send code again
          </Button>

          <Button
            variant="contained"
            disabled={value.length !== 6}
            onClick={handleSubmit}
            sx={{
              mt: 2,
              width: "100%",
              padding: "10px",
              textTransform: "none",
              borderRadius: "12px",
              bgcolor: "#005BFE",
              fontFamily: "var(--flex)",
              fontWeight: "500",
              fontSize: "16px",
            }}
          >
            Continue
          </Button>
        </Box>
      </Grid>
    </Grid>
  );
};

export default Verify;
