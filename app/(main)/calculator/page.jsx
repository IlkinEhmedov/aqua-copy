"use client";
import React, { useState } from "react";
import styles from "./page.module.scss";
import Breadcrumbs from "@/components/Breadcrumb";
import { Box, Grid } from "@mui/system";
import Image from "next/image";
import Statistics from "@/components/statistics/Statistics";
import Footer from "@/components/footer/Footer";
import { Button } from "@mui/material";

const Calculator = () => {
  const [width, setWidth] = useState("");
  const [length, setLength] = useState("");
  const [depth, setDepth] = useState("");
  const isDisabled = !width || !length || !depth;
  const [showResult, setShowResult] = useState(false);

  return (
    <>
      <Breadcrumbs />
      <Box className="container">
        <Grid container spacing={3} className={styles.calculatorArea}>
          {/* BEFORE CALCULATE */}
          {!showResult && (
            <Grid
              size={{ lg: 6, md: 6, sm: 6, xs: 12 }}
              className={`${styles.left} ${
              showResult ? styles.moveLeft : styles.moveRight
            }`}
            >
              <Box className={styles.icon}>
                <Image
                  width={52}
                  height={52}
                  alt="icon"
                  src={"/assets/svg/solar_calculator-bold.svg"}
                />
              </Box>

              <h1>Pool Chemical Calculator</h1>
              <p>Calculate the right dosage for your pool.</p>

              <Box className={styles.arrow}>
                <Image
                  width={64}
                  height={36}
                  alt="arrow"
                  src={"/assets/svg/arrow-right.svg"}
                />
              </Box>
            </Grid>
          )}

          {/* FORM */}

          <Grid
            size={{ lg: 6, md: 6, sm: 6, xs: 12 }}
            className={`${styles.calculator} `}
          >
            <Box className={`${styles.right} ${
              showResult ? styles.moveLeft : styles.moveRight
            }`}>
              <Box className={styles.card}>
                <h3>Pool size</h3>
                <Box className={styles.inputs}>
                  {/* WIDTH */}
                  <Box className={styles.inputBox}>
                    <span>Width</span>
                    <div className={styles.line}></div>
                    <input
                      type="number"
                      value={width}
                      onChange={(e) => setWidth(e.target.value)}
                    />
                    <span>(m)</span>
                  </Box>

                  {/* LENGTH */}
                  <Box className={styles.inputBox}>
                    <span>Lenght</span>
                    <div className={styles.line}></div>
                    <input
                      type="number"
                      value={length}
                      onChange={(e) => setLength(e.target.value)}
                    />
                    <span>(m)</span>
                  </Box>

                  {/* DEPTH */}
                  <Box className={styles.inputBox}>
                    <span>Average Depth</span>
                    <div className={styles.line}></div>
                    <input
                      type="number"
                      value={depth}
                      onChange={(e) => setDepth(e.target.value)}
                    />
                    <span>(m)</span>
                  </Box>
                </Box>
              </Box>
              {/* BUTTONS */}
              <Box className={styles.actions}>
                <Button
                  className={styles.clean}
                  onClick={() => {
                    setWidth("");
                    setLength("");
                    setDepth("");
                    setShowResult(false);
                  }}
                >
                  Clean
                </Button>

                <Button
                  className={styles.calculate}
                  disabled={isDisabled}
                  onClick={() => setShowResult(true)}
                >
                  Calculate Volume
                </Button>
              </Box>
            </Box>
          </Grid>

          {/* RESULT */}
          {showResult && (
            <Grid
              size={{ lg: 6, md: 6, sm: 6, xs: 12 }}
              className={styles.resultArea}
            >
              <Box className={styles.result}>
                <Box sx={{ display: "flex", gap: "6px", alignItems: "center" }}>
                  <Box className={styles.icon}>
                    <Image
                      width={24}
                      height={24}
                      alt="icon"
                      src={"/assets/svg/milk.svg"}
                    />
                  </Box>
                  <h3>Your result</h3>
                </Box>

                <Box className={styles.volume}>
                  <p>
                    Pool Volume: <b>{width * length * depth} m³</b>
                  </p>
                  <span>≈ {width * length * depth} tons of water</span>
                </Box>

                <Box className={styles.need}>
                  <Box
                    sx={{
                      borderBottom: "1px dashed #2222221F",
                      marginBottom: "10px",
                    }}
                  >
                    <h4>What you need</h4>
                  </Box>

                  <Box className={styles.list}>
                    <ul>
                      <li>
                        <span>Chlorine</span>
                        <span>
                          <b>240 g</b>
                          <small>/10tons</small>
                        </span>
                      </li>
                      <li>
                        <span>pH</span>
                        <span>
                          <b>240 g</b>
                          <small>/10tons</small>
                        </span>
                      </li>
                      <li>
                        <span>Algaecide</span>
                        <span>
                          <b>240 g</b>
                          <small>/10tons</small>
                        </span>
                      </li>
                      <li>
                        <span>Trichlor</span>
                        <span>
                          <b>240 g</b>
                          <small>/10tons</small>
                        </span>
                      </li>
                      <li>
                        <span>Calcium Hypochlorite</span>
                        <span>
                          <b>240 g</b>
                          <small>/10tons</small>
                        </span>
                      </li>
                    </ul>
                  </Box>
                </Box>

                <Box className={styles.actions}>
                  <a href="#">
                    See all products
                    <Box className={styles.arrow}>
                      <Image
                        width={64}
                        height={36}
                        alt="arrow"
                        src={"/assets/svg/arrow-right-blue.svg"}
                      />
                    </Box>
                  </a>
                </Box>
              </Box>
            </Grid>
          )}
        </Grid>
        
      </Box>
      
    </>
  );
};

export default Calculator;
