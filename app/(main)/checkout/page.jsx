"use client";

import FailedModal from "@/components/improveModal/failedModal";
import SuccessModal from "@/components/improveModal/successModal";
import AppleIcon from "@mui/icons-material/Apple";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import CreditCardIcon from "@mui/icons-material/CreditCard";
import { Box, Button, Container, Stack, Typography } from "@mui/material";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { plans } from "../dashboard/subscription/page";
import styles from "./page.module.scss";

const paymentMethods = [
  {
    id: "apple",
    name: "Apple Pay",
    icon: <AppleIcon fontSize="small" />,
  },
  {
    id: "google",
    name: "Google Pay",
    icon: (
      <img
        src="/assets/svg/googleLogin.svg"
        alt="Google Pay"
        className={styles.methodSvg}
      />
    ),
  },
  {
    id: "card",
    name: "Credit or debit card",
    icon: <CreditCardIcon fontSize="small" />,
  },
];

const Checkout = () => {
  const searchParams = useSearchParams();
  const planId = searchParams.get("plan");
  const [selectedMethod, setSelectedMethod] = useState("apple");

  const activePlan = plans.find((item) => item.id === Number(planId));

  const renderPlanIcon = (type) => {
    if (type === "stars") {
      return (
        <img src="/assets/svg/stars.svg" alt="" className={styles.planIcon} />
      );
    }

    return (
      <img src="/assets/svg/star_sub.svg" alt="" className={styles.planIcon} />
    );
  };
  const getPrice = (price) => {
    if (price === "Free") return 0;
    return Number(price?.replace("$", ""));
  };

  const [openSuccess, setopenSuccess] = useState(false);
  const [openFailed, setopenFailed] = useState(false);

  return (
    <>
      <Box className="container">
        <Container maxWidth={false} className={styles.wrapper}>
          <Typography className={styles.pageTitle}>Payment Details</Typography>

          <Box className={styles.grid}>
            <Box className={styles.left}>
              <Box className={styles.sectionCard}>
                <Typography className={styles.sectionLabel}>
                  About plan
                </Typography>

                <Box className={styles.planCard}>
                  <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    className={styles.planHeader}
                  >
                    <Stack direction="row" alignItems="center" spacing={1}>
                      {renderPlanIcon(activePlan?.iconType)}
                      <Typography className={styles.planTitle}>
                        {activePlan?.name}
                      </Typography>
                    </Stack>

                    <span className={styles.planPrice}>
                      ${getPrice(activePlan?.price).toFixed(2)}
                    </span>
                  </Stack>

                  <ul className={styles.featureList}>
                    {activePlan?.features.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                </Box>
              </Box>

              <Box className={styles.sectionCard}>
                <Typography className={styles.sectionLabel}>
                  Choose Payment methods
                </Typography>

                <Stack spacing={1}>
                  {paymentMethods.map((method) => (
                    <button
                      key={method.id}
                      type="button"
                      className={`${styles.methodItem} ${
                        selectedMethod === method.id
                          ? styles.methodItemActive
                          : ""
                      }`}
                      onClick={() => setSelectedMethod(method.id)}
                    >
                      <Stack direction="row" alignItems="center" spacing={1.5}>
                        <span className={styles.methodIcon}>{method.icon}</span>
                        <span className={styles.methodName}>{method.name}</span>
                      </Stack>

                      <span
                        className={`${styles.radio} ${
                          selectedMethod === method.id ? styles.radioActive : ""
                        }`}
                      />
                    </button>
                  ))}
                </Stack>
              </Box>
            </Box>

            <Box className={styles.summaryCard}>
              <Box className={styles.summaryBox}>
                <Box className={styles.summaryRow}>
                  <Typography className={styles.summaryLabel}>
                    Amount:
                  </Typography>
                  <Box className={styles.amountWrap}>
                    <span className={styles.oldPrice}>
                      ${getPrice(activePlan?.price).toFixed(2)}
                    </span>
                    <span className={styles.currentPrice}>
                      ${getPrice(activePlan?.price).toFixed(2)}
                    </span>
                  </Box>
                </Box>

                <Box className={styles.summaryRow}>
                  <Typography className={styles.summaryLabel}>Sale:</Typography>
                  <Typography className={styles.saleText}>
                    -${getPrice(activePlan?.price).toFixed(2)}
                  </Typography>
                </Box>
              </Box>

              <Button
                fullWidth
                variant="contained"
                className={styles.confirmBtn}
                endIcon={<ArrowOutwardIcon />}
                onClick={() => setopenFailed(true)}
              >
                CONFIRM
              </Button>
            </Box>
          </Box>
        </Container>
        
      </Box>
      
      <SuccessModal open={openSuccess} onClose={() => setopenSuccess(false)} />
      <FailedModal open={openFailed} onClose={() => setopenFailed(false)} />
    </>
  );
};

export default Checkout;
