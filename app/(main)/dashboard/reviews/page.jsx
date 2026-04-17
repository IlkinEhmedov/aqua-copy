"use client";

import Ratings from "@/components/DashboardRating/rating";
import {
  Box,
  MenuItem,
  Popover,
  Select,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import React, { useState } from "react";
import styles from "./page.module.scss";
import { DateCalendar, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import MyReviews from "@/components/myReviews/MyReviews";

const Reviews = () => {
  const [tab, setTab] = useState(0);
  const [filter, setFilter] = useState("all");
  const [anchorEl, setAnchorEl] = useState(null);

  const handleOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: "center", justifyContent: "space-between" }}>

        <Typography
          sx={{
            fontSize: "13px",
            color: "#22222280",
            fontFamily: "var(--flex)",
            mb: 1.5,
          }}
        >
          Ratings and reviews given to you by buyers
        </Typography>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >

          <Select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            IconComponent={KeyboardArrowDownIcon}
            size="small"
            MenuProps={{
              disableScrollLock: true,
            }}
            sx={{
              minWidth: 110,
              borderRadius: "10px",
              background: "#F4F4F4",
              fontFamily: "var(--flex)",
              fontSize: "14px",
              "& fieldset": {
                border: "none",
              },
              "& .MuiSelect-select": {
                py: "8px",
                pr: "28px !important",
              },
            }}
          >
            <MenuItem value="all" sx={{ fontFamily: "var(--flex)" }}>
              View all
            </MenuItem>
            <MenuItem value="positive" sx={{ fontFamily: "var(--flex)" }}>
              Positive
            </MenuItem>
            <MenuItem value="negative" sx={{ fontFamily: "var(--flex)" }}>
              Negative
            </MenuItem>
          </Select>

          <Box className={styles.button} onClick={handleOpen}>
            <Box className={styles.icon}>
              <img src="/assets/svg/menu-board.svg" alt="calendar icon" />
            </Box>
          </Box>

          <Popover
            open={open}
            anchorEl={anchorEl}
            disableScrollLock
            onClose={handleClose}
            anchorOrigin={{
              vertical: "bottom",
              horizontal: "left",
            }}
            slotProps={{
              paper: {
                sx: {
                  boxShadow: "none",
                  borderRadius: "20px",
                  border: "1px solid #ececec",
                },
              },
            }}
          >
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DateCalendar
                sx={{
                  "& *": {
                    fontFamily: "var(--flex)",
                    fontWeight: 400,
                  },
                }}
              />
            </LocalizationProvider>
          </Popover>
        </Box>
      </Box>

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 2,
          paddingBottom: "6px",
          borderBottom: "1px solid #2222221A",
        }}
      >
        <Tabs
          value={tab}
          onChange={(e, newValue) => setTab(newValue)}
          sx={{
            minHeight: "auto",
            "& .MuiTabs-indicator": {
              display: "none",
            },
            "& .MuiTab-root": {
              minHeight: "32px",
              minWidth: "unset",
              padding: "7px 12px",
              borderRadius: "999px",
              textTransform: "none",
              fontSize: "12px",
              fontWeight: 500,
              fontFamily: "var(--flex)",
              color: "#22222280",
              background: "#F7F7F7",
              mr: 1,
            },
            "& .Mui-selected": {
              background: "#222222",
              color: "#fff !important",
            },
          }}
        >
          <Tab label="Ratings and reviews" />
          <Tab label="My reviews" />
        </Tabs>

      </Box>

      {tab === 0 && <Ratings />}
      {tab === 1 && <MyReviews />}
    </Box>
  );
};

export default Reviews;
