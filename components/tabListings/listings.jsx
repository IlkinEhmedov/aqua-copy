"use client";
import { Box, Grid } from "@mui/system";
import styles from "./listings.module.scss";
import { products } from "@/data/data";
import ProdCard from "../prodCard/ProdCard";
import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import { useState } from "react";

function CustomTabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box>{children}</Box>}
    </div>
  );
}

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}
export default function ListingTabs({ gridSize }) {
  const [value, setValue] = useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
  return (
    <Box>
      <Tabs
        sx={{
          "& .MuiTabs-indicator": {
            display: "none",
          },
          margin: "16px 0",
          minHeight: "unset",
        }}
        className={styles.tabs}
        value={value}
        onChange={handleChange}
        aria-label="basic tabs example"
      >
        <Tab
          sx={{
            "&.Mui-selected": {
              backgroundColor: "#222222",
              color: "white !important",
            },
            margin: "0 6px",
            textTransform: "capitalize",
            borderRadius: "35px",
            padding: "8px 12px",
            minHeight: "unset",
            fontFamily: "var(--flex)",
          }}
          className={styles.tab}
          label="VIP Listings"
          {...a11yProps(0)}
        />
        <Tab
          sx={{
            "&.Mui-selected": {
              backgroundColor: "#222222",
              color: "white !important",
            },
            margin: "0 6px",
            textTransform: "capitalize",
            borderRadius: "35px",
            padding: "8px 12px",
            minHeight: "unset",
            fontFamily: "var(--flex)",
          }}
          className={styles.tab}
          label="All Listings"
          {...a11yProps(1)}
        />
        <Tab
          sx={{
            "&.Mui-selected": {
              backgroundColor: "#222222",
              color: "white !important",
            },
            margin: "0 6px",
            textTransform: "capitalize",
            borderRadius: "35px",
            padding: "8px 12px",
            minHeight: "unset",
            fontFamily: "var(--flex)",
          }}
          className={styles.tab}
          label="Products"
          {...a11yProps(2)}
        />
        <Tab
          sx={{
            "&.Mui-selected": {
              backgroundColor: "#222222",
              color: "white !important",
            },
            margin: "0 6px",
            textTransform: "capitalize",
            borderRadius: "35px",
            padding: "8px 12px",
            minHeight: "unset",
            fontFamily: "var(--flex)",
          }}
          className={styles.tab}
          label="Services"
          {...a11yProps(3)}
        />
      </Tabs>

      {/* VIP Listings */}
      <CustomTabPanel value={value} index={0}>
        <Grid container spacing={2} sx={{ paddingY: 2 }}>
          {products.map((item) => (
            <ProdCard gridSize={gridSize} key={item.id} item={item} />
          ))}
        </Grid>
      </CustomTabPanel>

      {/* All Listings */}
      <CustomTabPanel value={value} index={1}>
        <Grid container spacing={2} sx={{ paddingY: 2 }}>
          {products.map((item) => (
            <ProdCard gridSize={gridSize} key={item.id} item={item} />
          ))}
        </Grid>
        <Grid container spacing={2} sx={{ paddingY: 2 }}>
          {products.map((item) => (
            <ProdCard gridSize={gridSize} key={item.id} item={item} />
          ))}
        </Grid>
      </CustomTabPanel>

      {/* Products */}
      <CustomTabPanel value={value} index={2}>
        <Grid container spacing={2} sx={{ paddingY: 2 }}>
          {products.map((item) => (
            <ProdCard gridSize={gridSize} key={item.id} item={item} />
          ))}
        </Grid>
      </CustomTabPanel>

      {/* Services */}
      <CustomTabPanel value={value} index={3}>
        <Grid container spacing={2} sx={{ paddingY: 2 }}>
          {products.map((item) => (
            <ProdCard gridSize={gridSize} key={item.id} item={item} />
          ))}
        </Grid>
      </CustomTabPanel>
    </Box>
  );
}
