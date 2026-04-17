"use client";
import { useSearchParams } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumb";
import ProdCard from "@/components/prodCard/ProdCard";
import { products } from "@/data/data";
import { Box, Grid, style } from "@mui/system";
import Link from "next/link";
import React, { useState } from "react";
import styles from "./page.module.scss";
import { Button, FormControl, MenuItem, Select } from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Checkbox,
  FormControlLabel,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Footer from "@/components/footer/Footer";
import Image from "next/image";
import Statistics from "@/components/statistics/Statistics";

// main category
const categories = [
  {
    name: "Water Filtration & Treatment",
    slug: "filter",
    type: "Product",
    icon: "/assets/svg/filter.svg",
  },
  {
    name: "Pool products",
    slug: "pool",
    type: "Product",
    icon: "/assets/svg/pool.svg",
  },
  {
    name: "Pool chemicals",
    slug: "chemical",
    type: "Product",
    icon: "/assets/svg/chemical.svg",
  },
  {
    name: "SPA & WELLNESS",
    slug: "spa",
    type: "Service",
    icon: "/assets/svg/SPA.svg",
  },
];

// category
const filterCategories = [
  {
    title: "Filtration Components",
    items: ["Carbon filters", "Sediment filters", "Membranes"],
  },
  {
    title: "Commercial Water Treatment",
    items: ["Large RO", "UV systems"],
  },
  {
    title: "Industrial Water Treatment",
    items: ["Industrial RO", "Desalination"],
  },
];
// loc
const locations = ["Baku", "Dubai", "Russia", "China", "Qatar"];

export default function Products() {
  // view filter
  const [view, setView] = useState("All");

  const handleChange = (event) => {
    setView(event.target.value);
  };
  const filteredMainCategories =
    view === "All" ? categories : categories.filter((cat) => cat.type === view);

  const filteredMainProducts =
    view === "All" ? products : products.filter((item) => item.type === view);

  // sort filter
  const [sort, setSort] = useState("Newest");

  const handleSortChange = (event) => {
    setSort(event.target.value);
  };
  // active main category
  const searchParams = useSearchParams();
  const activeCategory = searchParams.get("category");

  const [expanded, setExpanded] = useState(0);

  const handleAccordion = (index) => {
    setExpanded((prev) => (prev === index ? null : index));
  };
  // category
  const [selectedCategories, setSelectedCategories] = useState({});
  const handleItemChange = (categoryTitle, item) => {
    setSelectedCategories((prev) => {
      const current = prev[categoryTitle] || [];

      const updated = current.includes(item)
        ? current.filter((i) => i !== item)
        : [...current, item];

      return {
        ...prev,
        [categoryTitle]: updated,
      };
    });
  };
  const handleCategoryChange = (categoryTitle, items) => {
    setSelectedCategories((prev) => {
      const current = prev[categoryTitle] || [];

      const allSelected = items.length === current.length;

      return {
        ...prev,
        [categoryTitle]: allSelected ? [] : items,
      };
    });
  };

  // loc
  const [locationSearch, setLocationSearch] = useState("");
  const [locationExpanded, setLocationExpanded] = useState(true);
  const [selectedLocations, setSelectedLocations] = useState([]);
  const filteredLocations = locations.filter((loc) =>
    loc.toLowerCase().includes(locationSearch.toLowerCase()),
  );
  const handleLocationChange = (loc) => {
    setSelectedLocations((prev) =>
      prev.includes(loc) ? prev.filter((l) => l !== loc) : [...prev, loc],
    );
  };

  // see more
  const [visibleCount, setVisibleCount] = useState(12);
  const visibleProducts = filteredMainProducts.slice(0, visibleCount);
  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 12);
  };

  return (
    <>
      <Breadcrumbs />
      {/* categories */}
      <Box className="container">
        <Box className={styles.categories}>
          {filteredMainCategories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/products?category=${cat.slug}`}
              className={`${styles.categoryItem} ${
                activeCategory === cat.slug ? styles.active : ""
              }`}
            >
              <div className={styles.icon}>
                <img src={cat.icon} alt="" />
              </div>
              <p>{cat.name}</p>
            </Link>
          ))}
        </Box>
      </Box>
      {/* products and filters */}
      <Box className="container">
        <Box className={styles.productsAndFilter}>
          <Box className={styles.top}>
            <h1>Water filtration & treatment</h1>
            <Box className={styles.selects}>
              <FormControl>
                <Select
                  value={view}
                  onChange={handleChange}
                  defaultValue="products"
                  displayEmpty
                  IconComponent={KeyboardArrowDownIcon}
                  renderValue={(value) => (
                    <span>
                      <span style={{ color: "#9E9E9E" }}>View:</span>{" "}
                      <span style={{ color: "#222222" }}>{value}</span>
                    </span>
                  )}
                  MenuProps={{
                    disableScrollLock: true,
                  }}
                  sx={{
                    background: "#fafafa",
                    borderRadius: "999px",
                    minWidth: "160px",
                    fontSize: "14px",
                    border: "1px solid #2222220F",

                    "& .MuiSelect-select": {
                      padding: "8px 36px 8px 14px",
                      display: "flex",
                      alignItems: "center",
                      fontFamily: "var(--flex)",
                    },
                    "& .MuiSvgIcon-root": {
                      color: "#22222280",
                    },

                    "& fieldset": {
                      border: "none",
                    },
                  }}
                >
                  <MenuItem value="All">All</MenuItem>
                  <MenuItem value="Product">Products</MenuItem>
                  <MenuItem value="Service">Services</MenuItem>
                </Select>
              </FormControl>
              <FormControl>
                <Select
                  value={sort}
                  onChange={handleSortChange}
                  defaultValue="newest"
                  displayEmpty
                  IconComponent={KeyboardArrowDownIcon}
                  renderValue={(value) => (
                    <span>
                      <span style={{ color: "#9E9E9E" }}>Sort by:</span>{" "}
                      <span style={{ color: "#222222" }}>{value}</span>
                    </span>
                  )}
                  MenuProps={{
                    disableScrollLock: true,
                  }}
                  sx={{
                    background: "#fafafa",
                    borderRadius: "999px",
                    minWidth: "160px",
                    fontSize: "14px",
                    border: "1px solid #2222220F",

                    "& .MuiSelect-select": {
                      padding: "8px 36px 8px 14px",
                      display: "flex",
                      alignItems: "center",
                      fontFamily: "var(--flex)",
                    },
                    "& .MuiSvgIcon-root": {
                      color: "#22222280",
                    },

                    "& fieldset": {
                      border: "none",
                    },
                  }}
                >
                  <MenuItem value="Newest">Newest</MenuItem>
                  <MenuItem value="Oldest">Oldest</MenuItem>
                </Select>
              </FormControl>
            </Box>
          </Box>
          <Grid container spacing={3} className={styles.productsFilter}>
            {/* LEFT - FILTER */}
            <Grid
              size={{ lg: 3, md: 4, sm: 6, xs: 12 }}
              className={styles.filter}
            >
              <form action=""></form>
              <Box className={styles.top}>
                <h3>Filter</h3>
                <Button>Clear</Button>
              </Box>

              <Box className={styles.filterSection}>
                <p>Price</p>
                <Box className={styles.priceInputs}>
                  <Box className={styles.inputBox}>
                    <span className={styles.label}>from:</span>
                    <input type="number" defaultValue={45} />
                    <span className={styles.currency}>$</span>
                  </Box>

                  <Box className={styles.inputBox}>
                    <span className={styles.label}>to:</span>
                    <input type="number" defaultValue={255} />
                    <span className={styles.currency}>$</span>
                  </Box>
                </Box>
              </Box>

              <Box className={styles.filterSection}>
                <p>Category</p>

                {filterCategories.map((cat, index) => (
                  <Accordion
                    key={index}
                    expanded={expanded === index}
                    onChange={() => handleAccordion(index)}
                    disableGutters
                    sx={{
                      boxShadow: "none",
                      borderRadius: "12px",
                    }}
                  >
                    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                      <FormControlLabel
                        sx={{
                          "& .MuiTypography-root": {
                            fontFamily: "var(--flex)",
                            fontSize: "14px",
                            color: "#222222CC",
                          },
                        }}
                        control={
                          <Checkbox
                            checked={
                              (selectedCategories[cat.title] || []).length ===
                              cat.items.length
                            }
                            onChange={() =>
                              handleCategoryChange(cat.title, cat.items)
                            }
                            icon={<span className={styles.customCheckbox} />}
                            checkedIcon={
                              <span
                                className={`${styles.customCheckbox} ${styles.checked}`}
                              />
                            }
                          />
                        }
                        label={cat.title}
                        onClick={(e) => e.stopPropagation()}
                      />
                    </AccordionSummary>

                    <AccordionDetails
                      className={styles.categoryItems}
                      sx={{
                        maxHeight: "200px",
                        overflowY: "auto",
                        paddingLeft: "22px",
                      }}
                    >
                      {cat.items.map((item, i) => (
                        <FormControlLabel
                          sx={{
                            "& .MuiTypography-root": {
                              fontFamily: "var(--flex)",
                              fontSize: "13px",
                            },
                          }}
                          key={i}
                          control={
                            <Checkbox
                              checked={(
                                selectedCategories[cat.title] || []
                              ).includes(item)}
                              onChange={() => handleItemChange(cat.title, item)}
                              icon={<span className={styles.customCheckbox} />}
                              checkedIcon={
                                <span
                                  className={`${styles.customCheckbox} ${styles.checked}`}
                                />
                              }
                            />
                          }
                          label={item}
                        />
                      ))}
                    </AccordionDetails>
                  </Accordion>
                ))}
              </Box>

              <Box className={styles.filterSection}>
                <p>Location</p>

                <Accordion
                  expanded={locationExpanded}
                  onChange={() => setLocationExpanded(!locationExpanded)}
                  disableGutters
                  sx={{
                    boxShadow: "none",
                    borderRadius: "12px",
                  }}
                >
                  <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                    <span style={{ fontSize: "14px", color: "#222222CC" }}>
                      Select Location
                    </span>
                  </AccordionSummary>

                  <AccordionDetails
                    sx={{
                      maxHeight: "240px",
                      overflowY: "auto",
                      padding: "10px 16px",
                    }}
                  >
                    {/* SEARCH */}
                    <Box className={styles.search}>
                      <Box className={styles.icon}>
                        <Image
                          width={18}
                          height={18}
                          alt="search"
                          src={"/assets/svg/search-normal.svg"}
                        ></Image>
                      </Box>
                      <input
                        type="text"
                        placeholder="Search"
                        value={locationSearch}
                        onChange={(e) => setLocationSearch(e.target.value)}
                      />
                    </Box>

                    {/* LIST */}
                    {filteredLocations.map((loc, i) => (
                      <FormControlLabel
                        sx={{
                          "& .MuiTypography-root": {
                            fontFamily: "var(--flex)",
                            fontSize: "14px",
                          },
                        }}
                        key={i}
                        control={
                          <Checkbox
                            checked={selectedLocations.includes(loc)}
                            onChange={() => handleLocationChange(loc)}
                            icon={<span className={styles.customCheckbox} />}
                            checkedIcon={
                              <span
                                className={`${styles.customCheckbox} ${styles.checked}`}
                              />
                            }
                          />
                        }
                        label={loc}
                      />
                    ))}
                  </AccordionDetails>
                </Accordion>
              </Box>
            </Grid>

            {/* RIGHT - PRODUCTS */}
            <Grid
              size={{ lg: 9, md: 8, sm: 6, xs: 12 }}
              className={styles.productsContent}
            >
              <Grid container spacing={2}>
                {visibleProducts.map((item) => (
                  <ProdCard
                    key={item.id}
                    item={item}
                    gridSize={{ lg: 3, md: 4, sm: 6, xs: 12 }}
                  />
                ))}
              </Grid>
              {/* SEE MORE BUTTON */}
              {visibleCount < filteredMainProducts.length && (
                <Button className={styles.more} onClick={handleLoadMore}>
                  See more
                </Button>
              )}
            </Grid>
          </Grid>
        </Box>
        
      </Box>
      
    </>
  );
}
