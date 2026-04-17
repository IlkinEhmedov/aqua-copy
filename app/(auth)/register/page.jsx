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

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showRepeatPassword, setShowRepeatPassword] = useState(false);

  const handleClickShowPassword = () => setShowPassword((show) => !show);
  const handleClickShowRepeatPassword = () =>
    setShowRepeatPassword((show) => !show);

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
                      color: "#22222280",
                      top: "10px",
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
                  Enter a password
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
              <FormControl fullWidth variant="outlined">
                <InputLabel
                  htmlFor="repeat-password"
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
                  Repeat Password
                </InputLabel>

                <OutlinedInput
                  id="repeat-password"
                  type={showRepeatPassword ? "text" : "password"}
                  sx={{
                    background: "#fff",
                    borderRadius: "16px",
                    height: "56px",
                    fontFamily: "var(--flex)",
                    "& fieldset": {
                      border: "none",
                    },
                  }}
                  endAdornment={
                    <InputAdornment>
                      <IconButton
                        aria-label={
                          showRepeatPassword
                            ? "hide the password"
                            : "display the password"
                        }
                        onClick={handleClickShowRepeatPassword}
                        onMouseDown={handleMouseDownPassword}
                        onMouseUp={handleMouseUpPassword}
                        edge="end"
                      >
                        {showRepeatPassword ? (
                          <VisibilityOff />
                        ) : (
                          <Visibility />
                        )}
                      </IconButton>
                    </InputAdornment>
                  }
                  label="Repeat password"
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

          <Button className={styles.btn}>Continue</Button>

          <Box className={styles.sign}>
            You have an account? <Link href={"/login"}>Sign up</Link>
          </Box>
        </Box>
      </Grid>
    </Grid>
  );
};

export default Register;
