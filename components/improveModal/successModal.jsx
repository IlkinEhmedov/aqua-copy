import CloseIcon from "@mui/icons-material/Close";
import {
  Box,
  Button,
  Dialog,
  DialogContent,
  IconButton,
  Typography,
} from "@mui/material";
import Image from "next/image";

export default function SuccessModal({ open, onClose }) {
  return (
    <>
      <Dialog
        open={open}
        onClose={onClose}
        maxWidth="xs"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: "40px",
            overflow: "visible",
            padding: "32px",
            maxWidth: "514px",
          },
        }}
      >
        <DialogContent sx={{ padding: "0" }}>
          {/* Header */}
          <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            flexDirection="column"
            gap={"16px"}
          >
            <Box display="flex" alignItems="center" gap="10px">
              <Box sx={{ width: "120px", height: "120px" }}>
                <Image
                  width={26}
                  height={26}
                  src={"/assets/svg/success.svg"}
                  alt="improve ai icon"
                />
              </Box>
            </Box>
            <Typography
              fontFamily="var(--flex)"
              fontSize={13}
              fontWeight={500}
              color="#49BF71"
              bgcolor="#49BF7124"
              padding="5px 14px"
              borderRadius="40px"
            >
              Successful
            </Typography>
            <Typography fontFamily="var(--flex)" fontSize={24} fontWeight={600}>
              Your payment is done{" "}
            </Typography>
          </Box>
          <IconButton
            sx={{
              position: "absolute",
              top: "-10px",
              right: "-10px",
              width: "42px",
              height: "42px",
              borderRadius: "15px",
              border: "1px solid #ECECEC",
              background: "#F7F7F7",
              padding: "6px",
            }}
            onClick={onClose}
          >
            <CloseIcon />
          </IconButton>

          <Typography
            fontSize={14}
            color="#22222280"
            mt={1}
            mb={2}
            fontWeight={400}
            textAlign={"center"}
            fontFamily={"var(--flex)"}
          >
            Payment confirmed. Your listing has been upgraded and is now
            highlighted to attract more views.
          </Typography>

          <Box
            display="flex"
            gap={2}
            bgcolor="#f7f7f7"
            borderRadius="16px"
            padding="12px"
          >
            <Box sx={{ width: "40px", height: "40px", flexShrink: "0" }}>
              <Image
                width={24}
                height={24}
                alt="icon"
                src="./assets/svg/crown-2.svg"
              ></Image>
            </Box>
            <Typography
              fontSize={13}
              color="#222222CC"
              fontWeight={400}
              fontFamily={"var(--flex)"}
            >
              This listing has been upgraded to VIP and is now prioritized in
              its region.
            </Typography>
          </Box>

          {/* Actions */}
          <Box display="flex" flexDirection="column" gap={2} mt={3}>
            <Button
              sx={{
                fontWeight: "500",
                fontSize: "15px",
                borderRadius: "14px",
                textTransform: "none",
                fontFamily: "var(--flex)",
                padding: "12px 16px",
                bgcolor: "#005BFE",
                boxShadow: "none",
                "&:hover": {
                  boxShadow: "none",
                },
              }}
              fullWidth
              variant="contained"
            >
              View upgraded listing
            </Button>
            <Button
              sx={{
                color: "#222",
                fontWeight: "500",
                fontSize: "15px",
                borderRadius: "14px",
                textTransform: "none",
                fontFamily: "var(--flex)",
                padding: "12px 16px",
                bgcolor: "#fff",
                boxShadow: "none",
                border: "1px solid #22222214",

                "&:hover": {
                  boxShadow: "none",
                },
              }}
              fullWidth
              variant="contained"
            >
              Payment details
            </Button>
          </Box>
        </DialogContent>
      </Dialog>
    </>
  );
}
