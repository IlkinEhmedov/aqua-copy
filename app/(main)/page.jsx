import Hero from "@/components/Hero/Hero";
import ProdCard from "@/components/prodCard/ProdCard";
import { products } from "@/data/data";
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import { Box, Grid } from "@mui/material";
import Image from "next/image";
import Link from "next/link";
import styles from "../page.module.scss";

export default function Home() {
  return (
    <Box>

      {/* Hero */}
      <Hero />
      {/* Hero */}

      <Box className={`container ${styles.marginTop}`}>

        {/* Products */}
        <Box className={styles.placement}>
          <Box className={styles.top} sx={{ display: 'flex', alignItems: "center", justifyContent: "space-between" }}>
            <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
              <Box className={styles.img}>
                <Image width={42} height={42} src={'/assets/svg/HomeStar.svg'} alt="icons" />
              </Box>
              <h2>Home page placement</h2>
            </Box>
            <Link href={'#'} className={styles.link}>
              <span>See all</span>
              <KeyboardArrowRightIcon />
            </Link>
          </Box>

          <Grid container spacing={2} sx={{ paddingY: 2 }}>
            {products.map(item => (
              <ProdCard key={item.id} item={item} />
            ))}
          </Grid>
        </Box>
        {/* Products */}

        {/* Two Cards */}
        <Box className={styles.twoCards}>
          <Grid container spacing={2}>

            <Grid size={{ md: 6, sm: 12 }} className={styles.card}>
              <Box className={styles.content}>
                <p>Want to publish your pool product listing?</p>
                <span>Add your products and connect directly with
                  ready-to-buy customers</span>
                <Link href={'#'} className={styles.link}>Register now</Link>
              </Box>
              <Box className={styles.img}>
                <Image width={200} height={180} alt="image" src={'/assets/svg/tac.svg'} />
              </Box>
            </Grid>

            <Grid size={{ md: 6, sm: 12 }} className={styles.card}>
              <Box className={styles.content}>
                <p>Looking to upgrade your pool?</p>
                <span>Discover premium pool products and equipment with expert support</span>
                <Link href={'#'} className={styles.link}>See all products</Link>
              </Box>
              <Box className={styles.img}>
                <Image width={200} height={180} alt="image" src={'/assets/svg/bottle.svg'} />
              </Box>
            </Grid>
          </Grid>
        </Box>
        {/* Two Cards */}

        {/* VİP Products */}
        <Box className={styles.placement}>
          <Box className={styles.top} sx={{ display: 'flex', alignItems: "center", justifyContent: "space-between" }}>
            <h2>VIP Products/Services</h2>
            <Link href={'#'} className={styles.link}>
              <span>See all</span>
              <KeyboardArrowRightIcon />
            </Link>
          </Box>

          <Grid container spacing={2} sx={{ paddingY: 2 }}>
            {products.map(item => (
              <ProdCard key={item.id} item={item} />
            ))}
            {products.map(item => (
              <ProdCard key={item.id} item={item} />
            ))}
          </Grid>
        </Box>
        {/* VİP Products */}

        {/* Popular Products */}
        <Box className={styles.placement}>
          <Box className={styles.top} sx={{ display: 'flex', alignItems: "center", justifyContent: "space-between" }}>
            <h2>Popular in your area</h2>
            <Link href={'#'} className={styles.link}>
              <span>See all</span>
              <KeyboardArrowRightIcon />
            </Link>
          </Box>

          <Grid container spacing={2} sx={{ paddingY: 2 }}>
            {products.map(item => (
              <ProdCard key={item.id} item={item} />
            ))}
          </Grid>
        </Box>
        {/* Popular Products */}

        {/* Latest Products */}
        <Box className={styles.placement}>
          <Box className={styles.top} sx={{ display: 'flex', alignItems: "center", justifyContent: "space-between" }}>
            <h2>Latest listing</h2>
            <Link href={'#'} className={styles.link}>
              <span>See all</span>
              <KeyboardArrowRightIcon />
            </Link>
          </Box>

          <Grid container spacing={2} sx={{ paddingY: 2 }}>
            {products.map(item => (
              <ProdCard key={item.id} item={item} />
            ))}
          </Grid>
          <Box className={styles.poolSeason}>
            <Image width={1200} height={250} src={'/assets/images/poolSeason.png'} alt="pool seasonn starts here image" />
          </Box>
          <Grid container spacing={2} sx={{ paddingY: 2 }}>
            {products.map(item => (
              <ProdCard key={item.id} item={item} />
            ))}
          </Grid>
        </Box>
        {/* Latest Products */}
      </Box>



    </Box>
  );
}
