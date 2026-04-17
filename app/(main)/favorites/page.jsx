import { Box, Grid } from "@mui/material";
import React from "react";
import styles from "./page.module.scss";
import Breadcrumbs from "@/components/Breadcrumb";
import Statistics from "@/components/statistics/Statistics";
import Footer from "@/components/footer/Footer";
import Image from "next/image";
import ProdCard from "@/components/prodCard/ProdCard";
import { products } from "@/data/data";

const Favorites = () => {
  return (
    <Box>
      <Box className="container">
        <Breadcrumbs />
        <Box className={styles.favorite}>
          <Box className={styles.text}>
            <Box className={styles.icon}>
              <Image
                width={20}
                height={20}
                alt="icon"
                src={"/assets/svg/fav.svg"}
              ></Image>
            </Box>
            <h1>Favorites</h1>
          </Box>
          <Grid className={styles.productsContent}>
            <Grid container spacing={2}>
              {products.map((item, index) => (
                <ProdCard key={index} item={item} />
              ))}
            </Grid>
          </Grid>
        </Box>
        
      </Box>
      
    </Box>
  );
};

export default Favorites;
