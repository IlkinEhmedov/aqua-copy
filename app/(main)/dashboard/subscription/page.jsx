"use client";

import React from "react";
import { Box, Button, Container, Stack, Typography } from "@mui/material";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import styles from "./page.module.scss";
import { useRouter } from "next/navigation";

export const plans = [
  {
    id: 1,
    name: "Basic Plan",
    price: "Free",
    iconType: "dot",
    current: true,
    renewDate: "24 Mar 2026",
    buttonType: "current",
    buttonText: "Current plan",
    hasArrow: false,
    features: [
      "Basic analytics",
      "Post up to X listings",
      "Standard visibility",
      "Basic analytics",
      "Post up to X listings",
      "Standard visibility",
    ],
  },
  {
    id: 2,
    name: "Plan 2",
    price: "$12.99",
    iconType: "stars",
    highlighted: true,
    buttonType: "middle",
    buttonText: "Upgrade plan",
    hasArrow: false,
    features: [
      "Higher visibility",
      "Priority support",
      "Advanced analytics",
      "Verified Pro eligibility",
      "Priority support",
      "Advanced analytics",
      "Verified Pro eligibility",
    ],
  },
  {
    id: 3,
    name: "VIP Pro Plan",
    price: "$24.99",
    iconType: "badge",
    buttonType: "vip",
    buttonText: "Upgrade plan",
    hasArrow: true,
    features: [
      "Post up to X listings",
      "Standard visibility",
      "Basic analytics",
      "Post up to X listings",
      "Standard visibility",
      "Basic analytics",
    ],
  },
];

const Subscription = () => {
  const router = useRouter();
  const renderPlanIcon = (type, highlighted) => {
    if (type === "dot") return <span className={styles.dotIcon} />;

    if (type === "stars") {
      return (
        <img src={"/assets/svg/stars.svg"} alt="" className={styles.svgIcon} />
      );
    }

    return (
      <img src="/assets/svg/star_sub.svg" alt="" className={styles.svgIcon} />
    );
  };

  return (
    <Container className={styles.wrapper}>
      <p className={styles.subtitle}>
        Subscribe, get your ads featured, and reach a wider audience of buyers.
      </p>

      <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
        {plans.map((plan) => {
          const priceClass = `${styles.price} ${
            plan.id === 1
              ? styles.basicPrice
              : plan.id === 2
                ? styles.proPrice
                : styles.vipPrice
          }`;

          const buttonClass = `
            ${styles.upgradeBtn}
            ${plan.buttonType === "current" ? styles.currentBtn : ""}
            ${plan.buttonType === "middle" ? styles.middleBtn : ""}
            ${plan.buttonType === "vip" ? styles.vipBtn : ""}
          `;

          return (
            <Box
              key={plan.id}
              className={`${styles.card} ${
                plan.highlighted ? styles.highlighted : ""
              }`}
            >
              <Stack spacing={2} sx={{ height: "100%" }}>
                <Stack
                  className={styles.header}
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                  pb="10px"
                >
                  <Stack direction="row" alignItems="center" spacing={1}>
                    {renderPlanIcon(plan.iconType, plan.highlighted)}
                    <Typography
                      variant="h6"
                      className={`${styles.title} ${
                        plan.highlighted ? styles.highlightedTitle : ""
                      }`}
                    >
                      {plan.name}
                    </Typography>
                  </Stack>

                  <span className={priceClass}>{plan.price}</span>
                </Stack>

                <ul className={styles.list}>
                  {plan.features.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>

                <Box>
                  {plan.current && (
                    <Typography className={styles.renew}>
                      Renews on: <span>{plan.renewDate}</span>
                    </Typography>
                  )}

                  <Button
                    variant="contained"
                    fullWidth
                    className={buttonClass}
                    endIcon={plan.hasArrow ? <ArrowOutwardIcon /> : null}
                    onClick={() => {
                      if (!plan.current) {
                        router.push(`/checkout?plan=${plan.id}`);
                      }
                    }}
                  >
                    {plan.buttonText}
                  </Button>
                </Box>
              </Stack>
            </Box>
          );
        })}
      </Stack>
    </Container>
  );
};

export default Subscription;
