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
  FormControl,
  InputLabel,
  OutlinedInput,
  IconButton,
  InputAdornment,
} from "@mui/material";
import AuthBanner from "@/components/AuthBanner/AuthBanner";
import styles from "./page.module.scss";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import Link from "next/link";
import Image from "next/image";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);

  const handleClickShowPassword = () => setShowPassword((show) => !show);

  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };

  const handleMouseUpPassword = (event) => {
    event.preventDefault();
  };
  return (
    <Grid container spacing={3} className={styles.loginArea}>
      <Grid size={{ md: 6, sm: 12 }}>
        <AuthBanner />
      </Grid>
      <Grid size={{ md: 6, sm: 12 }}>
        <Box className={styles.right}>
          <Box className={styles.text}>
            <h1>Sign in to your account</h1>
            <p>Use your email address to securely access your account.</p>
          </Box>

          <Box className={styles.login}>
            <Box className={styles.inputs}>
              <FormControl fullWidth>
                <TextField
                  fullWidth
                  label="Your email"
                  variant="outlined"
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      background: "#fff",
                      borderRadius: "16px",
                      fontFamily: "var(--flex)",
                      height: "56px",
                      "& fieldset": {
                        border: "none",
                      },
                    },
                    "& .MuiInputLabel-root": {
                      color: "#22222280",
                      fontSize: "14px",
                      fontFamily: "var(--flex)",
                    },
                    "& .MuiInputLabel-root.Mui-focused": {
                      top: "10px",
                      color: "#22222280",
                    },
                  }}
                />
              </FormControl>

              <FormControl fullWidth variant="outlined">
                <InputLabel
                  htmlFor="password"
                  sx={{
                    color: "#22222280",
                    fontSize: "14px",
                    fontFamily: "var(--flex)",
                    "&.Mui-focused": {
                      color: "#22222280",
                      top: "10px",
                    },
                  }}
                >
                  Password
                </InputLabel>

                <OutlinedInput
                  id="password"
                  type={showPassword ? "text" : "password"}
                  sx={{
                    background: "#fff",
                    borderRadius: "16px",
                    height: "56px",
                    fontFamily: "var(--flex)",
                    "& fieldset": {
                      border: "none",
                    },
                    "& .MuiInputLabel-root.Mui-focused": {
                      top: "10px",
                    },
                  }}
                  endAdornment={
                    <InputAdornment position="end">
                      <IconButton
                        aria-label={
                          showPassword
                            ? "hide the password"
                            : "display the password"
                        }
                        onClick={handleClickShowPassword}
                        onMouseDown={handleMouseDownPassword}
                        onMouseUp={handleMouseUpPassword}
                        edge="end"
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  }
                  label="Password"
                />
              </FormControl>
            </Box>

            <Box className={styles.or}>
              <Box className={styles.line}></Box>
              <p>or sign in with</p>
              <Box className={styles.line}></Box>
            </Box>
            <Box className={styles.account}>
              <Button className={styles.icon}>
                <Image
                  width={40}
                  height={40}
                  alt="google"
                  src={"./assets/svg/googleLogin.svg"}
                ></Image>
              </Button>
              <Button className={styles.icon}>
                <Image
                  width={40}
                  height={40}
                  alt="google"
                  src={"./assets/svg/appleLogin.svg"}
                ></Image>
              </Button>
              <Button className={styles.icon}>
                <Image
                  width={40}
                  height={40}
                  alt="google"
                  src={"./assets/svg/face.svg"}
                ></Image>
              </Button>
            </Box>
          </Box>

          <Button className={styles.btn}>Sign into your account</Button>

          <Box className={styles.sign}>
            You don’t have an account? <Link href={"/register"}>Sign up</Link>
          </Box>
        </Box>
      </Grid>
    </Grid>
  );
};

export default Login;
