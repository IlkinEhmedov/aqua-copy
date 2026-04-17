"use client";

import React, { useState } from "react";
import {
  Box,
  MenuItem,
  Select,
  FormControl,
  OutlinedInput,
} from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import Image from "next/image";
import styles from "./page.module.scss";

const devices = [
  {
    id: 1,
    name: "Shafa's mac",
    sub: "Apple",
    os: "macOS 12.6.8",
    ip: "192.168.1.91",
    activity: "10 hours ago",
    status: "Active",
    type: "laptop",
  },
  {
    id: 2,
    name: "Omar's Redmi",
    sub: "redmi 5",
    os: "Redmi 10",
    ip: "192.168.1.94",
    activity: "1 day ago",
    status: "Deactive",
    type: "phone",
  },
  {
    id: 3,
    name: "Omar's Redmi",
    sub: "redmi 5",
    os: "Redmi 10",
    ip: "192.168.1.94",
    activity: "1 day ago",
    status: "Deactive",
    type: "phone",
  },
];

const currencies = [
  {
    id: "usd",
    name: "US Dollar",
    code: "USD",
    symbol: "$",
    flag: "/assets/svg/flag1.svg",
  },
  {
    id: "eur",
    name: "Euro",
    code: "EUR",
    symbol: "€",
    flag: "/assets/svg/flag1.svg",
  },
];

export default function SettingsPage() {
  const [currency, setCurrency] = useState("usd");

  return (
    <Box className={styles.settingsPage}>
      <p className={styles.pageNote}>Manage your account and preferences.</p>

      <Box className={styles.section}>
        <h4>Logged in devices</h4>

        <Box className={styles.devicesTable}>
          <Box className={`${styles.deviceRow} ${styles.headRow}`}>
            <span>Device</span>
            <span>Operating System</span>
            <span>IP Address</span>
            <span>Activity</span>
            <span></span>
          </Box>

          {devices.map((item) => (
            <Box key={item.id} className={styles.deviceRow}>
              <Box className={styles.deviceInfo}>
                <Box className={styles.deviceIcon}>
                  {item.type === "laptop" ? (
                    <Image
                      width={20}
                      height={18}
                      alt="image"
                      src="/assets/svg/laptop.svg"
                    />
                  ) : (
                    <Image
                      width={20}
                      height={18}
                      alt="image"
                      src="/assets/svg/mobile 1.svg"
                    />
                  )}
                </Box>

                <Box className={styles.deviceText}>
                  <span className={styles.deviceName}>{item.name}</span>
                  <span className={styles.deviceSub}>{item.sub}</span>
                </Box>
              </Box>

              <span className={styles.cell}>{item.os}</span>
              <span className={styles.cell}>{item.ip}</span>
              <span className={styles.cell}>{item.activity}</span>

              <Box className={styles.statusWrap}>
                <span
                  className={
                    item.status === "Active"
                      ? styles.activeChip
                      : styles.deactiveChip
                  }
                >
                  {item.status}
                </span>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>

      <Box className={styles.section}>
        <Box className={styles.currencyHead}>
          <h4>Currency</h4>
          <p>Prices will be displayed in the selected currency.</p>
        </Box>

        <FormControl fullWidth className={styles.currencyControl}>
          <Select
            sx={{
              borderRadius: "16px",
              backgroundColor: "#fff",

              "& .MuiOutlinedInput-notchedOutline": {
                border: "none",
              },
              "&:hover .MuiOutlinedInput-notchedOutline": {
                border: "none",
              },
              "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                border: "none",
              },
            }}
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            input={<OutlinedInput />}
            IconComponent={KeyboardArrowDownIcon}
            displayEmpty
            renderValue={(selected) => {
              const selectedCurrency = currencies.find(
                (item) => item.id === selected,
              );

              if (!selectedCurrency) return null;

              return (
                <Box className={styles.currencyValue}>
                  <Box className={styles.currencyLeft}>
                    <Image
                      src={selectedCurrency.flag}
                      alt={selectedCurrency.code}
                      width={30}
                      height={30}
                      className={styles.flag}
                    />

                    <Box className={styles.info}>
                      <span className={styles.title}>
                        {selectedCurrency.symbol} {selectedCurrency.name}
                      </span>
                      <span className={styles.badge}>
                        {selectedCurrency.code}
                      </span>
                    </Box>
                  </Box>
                </Box>
              );
            }}
            MenuProps={{
              disableScrollLock: true,
              PaperProps: {
                sx: {
                  mt: 1,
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
            className={styles.currencySelect}
          >
            {currencies.map((item) => (
              <MenuItem key={item.id} value={item.id}>
                <Box className={styles.menuItemContent}>
                  <Box
                    sx={{
                      width: "34px",
                    }}
                  >
                    <Image
                      src={item.flag}
                      alt={item.code}
                      width={24}
                      height={24}
                    />
                  </Box>
                  <Box className={styles.menuItemInfo}>
                    <span>
                      {item.symbol} {item.name}
                    </span>
                    <span className={styles.menuBadge}>{item.code}</span>
                  </Box>
                </Box>
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>
    </Box>
  );
}
