"use client";

import React, { useMemo, useState } from "react";
import { Box, Tab, Tabs, Popover } from "@mui/material";
import Image from "next/image";
import { DateCalendar, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import styles from "./page.module.scss";
import PaymentModal from "@/components/improveModal/paymentModal";

const payments = [
  {
    id: 1,
    type: "vip",
    title: "VIP Listing – Pool Chlorine Tablets",
    provider: "Mastercard ••••8221",
    providerImg: "/assets/svg/master.svg",
    amount: 29,
    date: "Jan 28, 2026",
    groupDate: "22 May, 2026",
    icon: "/assets/svg/crown.svg",
  },
  {
    id: 2,
    type: "boost",
    title: "Standard Listing – Pool Cleaning Kit",
    provider: "Visa ••••4532",
    providerImg: "/assets/svg/master.svg",
    amount: 49,
    date: "Feb 15, 2026",
    groupDate: "22 May, 2026",
    icon: "/assets/svg/rocket.svg",
  },
  {
    id: 3,
    type: "subscriptions",
    title: "Pro Plan Renewal",
    provider: "Google pay",
    providerImg: "/assets/svg/googleLogin.svg",
    amount: 29,
    date: "Jan 28, 2026",
    groupDate: "22 May, 2026",
    icon: "/assets/svg/stars copy.svg",
  },
  {
    id: 4,
    type: "vip",
    title: "Premium Listing – Hot Tub Chemicals",
    provider: "Amex ••••2354",
    providerImg: "/assets/svg/master.svg",
    amount: 59,
    date: "Mar 10, 2026",
    groupDate: "22 May, 2026",
    icon: "/assets/svg/crown.svg",
  },
  {
    id: 5,
    type: "boost",
    title: "Standard Listing – Pool Cleaning Kit",
    provider: "Visa ••••4532",
    providerImg: "/assets/svg/master.svg",
    amount: 49,
    date: "Feb 15, 2026",
    groupDate: "22 May, 2026",
    icon: "/assets/svg/rocket.svg",
  },
  {
    id: 6,
    type: "subscriptions",
    title: "Pro Plan Renewal",
    provider: "Google pay",
    providerImg: "/assets/svg/googleLogin.svg",
    amount: 29,
    date: "Jan 28, 2026",
    groupDate: "22 May, 2026",
    icon: "/assets/svg/stars copy.svg",
  },
];

const tabs = [
  { label: "All", value: "all" },
  { label: "VIP", value: "vip" },
  { label: "Subscriptions", value: "subscriptions" },
  { label: "Boost", value: "boost" },
  { label: "Pin", value: "pin" },
];

export default function PaymentsPage() {
  const [openModal, setOpenModal] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [activeTab, setActiveTab] = useState("all");
  const [range, setRange] = useState("7days");
  const [anchorEl, setAnchorEl] = useState(null);

  const handleOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);

  const filteredPayments = useMemo(() => {
    if (activeTab === "all") return payments;
    return payments.filter((item) => item.type === activeTab);
  }, [activeTab]);

  const groupedPayments = useMemo(() => {
    return filteredPayments.reduce((acc, item) => {
      if (!acc[item.groupDate]) acc[item.groupDate] = [];
      acc[item.groupDate].push(item);
      return acc;
    }, {});
  }, [filteredPayments]);

  return (
    <Box className={styles.paymentsPage}>
      <p className={styles.note}>
        The payment transactions you make for your listings are presented on
        this page.
      </p>
      <Box className={styles.topBar}>
        <Tabs
          value={activeTab}
          onChange={(e, val) => setActiveTab(val)}
          sx={{
            minHeight: "auto",
            "& .MuiTabs-indicator": {
              display: "none",
            },
            "& .MuiTab-root": {
              minHeight: "32px",
              minWidth: "unset",
              padding: "8px 12px",
              borderRadius: "16px",
              textTransform: "none",
              fontSize: "14px",
              fontWeight: 500,
              fontFamily: "var(--flex)",
              color: "#22222280",
              background: "#F7F7F7",
              marginRight: "6px",
              border: "1px solid #2222220F",
            },
            "& .Mui-selected": {
              background: "#222222",
              color: "#fff !important",
            },
          }}
        >
          {tabs.map((tab) => (
            <Tab key={tab.value} label={tab.label} value={tab.value} />
          ))}
        </Tabs>

        <Box className={styles.filters}>
          <button
            className={range === "7days" ? styles.activeRange : ""}
            onClick={() => setRange("7days")}
          >
            Last 7 Days
          </button>
          <button
            className={range === "month" ? styles.activeRange : ""}
            onClick={() => setRange("month")}
          >
            This Month
          </button>
          <Box className={styles.button} onClick={handleOpen}>
            <Box className={styles.icon}>
              <img src="/assets/svg/menu-board.svg" alt="calendar icon" />
            </Box>
          </Box>

          <Popover
            open={open}
            anchorEl={anchorEl}
            onClose={handleClose}
            disableScrollLock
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
      <Box className={styles.content}>
        {Object.entries(groupedPayments).map(([date, items]) => (
          <Box key={date} className={styles.group}>
            <p className={styles.groupDate}>{date}</p>

            <Box className={styles.list}>
              {items.map((item) => (
                <Box
                  key={item.id}
                  className={styles.row}
                  onClick={() => {
                    setSelectedPayment(item);
                    setOpenModal(true);
                  }}
                >
                  <Box className={styles.left}>
                    <Box className={styles.iconWrap}>
                      <Image
                        src={item.icon}
                        alt={item.title}
                        width={20}
                        height={20}
                      />
                    </Box>

                    <Box className={styles.info}>
                      <h4>{item.title}</h4>
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                        }}
                      >
                        <Image
                          src={item.providerImg}
                          alt="logo"
                          width={20}
                          height={20}
                        />
                        <span>{item.provider}</span>
                      </Box>
                    </Box>
                  </Box>
                  <Box className={styles.right}>
                    <strong>${item.amount}</strong>
                    <span>{item.date}</span>
                  </Box>
                </Box>
              ))}
            </Box>
          </Box>
        ))}
      </Box>
      <PaymentModal
        open={openModal}
        onClose={() => setOpenModal(false)}
        payment={selectedPayment}
      />
    </Box>
  );
}
