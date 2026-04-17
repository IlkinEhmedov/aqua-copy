"use client";

import React, { useState } from "react";
import styles from "./page.module.scss";
import {
  Box,
  Button,
  Checkbox,
  FormControl,
  FormControlLabel,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
} from "@mui/material";
import Image from "next/image";
import ImproveModal from "@/components/improveModal/improveModal";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import SeeModal from "@/components/improveModal/SeeModal";
import AddModal from "@/components/improveModal/AddModal";
import Link from "next/link";

const Profile = () => {
  const [banner, setBanner] = useState(null);
  const [open, setOpen] = useState(false);
  const [seeOpen, setSeeOpen] = useState(false);
  const [addOpen, setAddOpen] = useState(false);
  const [service, setService] = useState("");
  const [seller, setSeller] = useState("");
  const [years, setYears] = useState("");
  const [size, setSize] = useState("");
  const [country, setCountry] = useState("");

  const handleUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setBanner(url);
    }
  };
  const [avatar, setAvatar] = useState("/assets/images/seller_pp.jpg");

  const handleAvatarChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setAvatar(URL.createObjectURL(file));
    }
  };
  return (
    <Box className={styles.profile}>
      <p>Update and manage your business profile</p>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>

        <Stack direction="row" spacing={2} alignItems="center">
          <Box className={styles.avatar}>
            {/* hidden input */}
            <input
              type="file"
              accept="image/*"
              id="avatarUpload"
              hidden
              onChange={handleAvatarChange}
            />

            {/* avatar image */}
            <Image width={60} height={60} alt="seller" src={avatar} />

            {/* camera icon → klik trigger */}
            <label htmlFor="avatarUpload">
              <Image
                width={20}
                height={20}
                alt="camera"
                src="/assets/svg/camera.svg"
                className={styles.camera}
              />
            </label>
          </Box>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: "6px",
            }}
          >
            <h3>PSG Pool Services</h3>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: "4px",
              }}
            >
              <Box className={styles.verified}>
                <Box className={styles.icon}>
                  <Image
                    width={12}
                    height={12}
                    alt="icon"
                    src={"/assets/svg/verify.svg"}
                  ></Image>
                </Box>
                Verified
              </Box>
              <Box className={styles.pro}>
                <Box className={styles.icon}>
                  <Image
                    width={12}
                    height={12}
                    alt="icon"
                    src={"/assets/svg/crown_wh.svg"}
                  ></Image>
                </Box>
                VIP Best Seller
              </Box>
            </Box>
          </Box>
        </Stack>
        <Link href={'/register'} className={styles.becomeSeller}>Become a seller</Link>
      </Box>

      <Box className={styles.bannerWrapper}>
        <input
          type="file"
          accept="image/*"
          id="bannerUpload"
          hidden
          onChange={handleUpload}
        />

        {!banner ? (
          <label htmlFor="bannerUpload" className={styles.bannerEmpty}>
            <p>
              <span>+</span> Add banner
            </p>
          </label>
        ) : (
          <Box className={styles.banner}>
            <Image
              src={banner}
              alt="banner"
              fill
              className={styles.bannerImage}
            />

            <label htmlFor="bannerUpload" className={styles.changeBtn}>
              <Image
                width={20}
                height={20}
                alt="camera"
                src={"/assets/svg/refresh.svg"}
                className={styles.camera}
              ></Image>
              Change image
            </label>
          </Box>
        )}
      </Box>
      <Box className={styles.profileInfo}>
        <h4>Profile information</h4>

        <Box className={styles.row}>
          <Box className={styles.inputWrap}>
            <Image
              src="/assets/svg/pp.svg"
              alt="user"
              width={16}
              height={16}
              className={styles.icon}
            />
            <TextField
              fullWidth
              label="Name"
              variant="outlined"
              sx={{
                background: "#fff",
                borderRadius: "16px",
                color: "#222222",

                "& .MuiOutlinedInput-root": {
                  "& fieldset": {
                    border: "none",
                    paddingLeft: "30px",
                    fontFamily: "var(--flex)",
                    color: "#222222",
                  },
                  "& .MuiOutlinedInput-input": {
                    paddingLeft: "42px",
                    color: "#22222280",
                    fontFamily: "var(--flex)",
                  },
                },

                "& .MuiInputLabel-root": {
                  fontFamily: "var(--flex)",
                  paddingLeft: "30px",
                  transform: "translate(14px, 16px) scale(1)",
                },

                "& .MuiInputLabel-root.Mui-focused, & .MuiInputLabel-root.MuiInputLabel-shrink":
                {
                  transform: "translate(14px, 1px) scale(0.75)",
                  color: "#22222280",
                },
              }}
            />
          </Box>
          <Box className={styles.inputWrap}>
            <Image
              src="/assets/svg/sms.svg"
              alt="user"
              width={16}
              height={16}
              className={styles.icon}
            />
            <TextField
              fullWidth
              label="E-mail"
              variant="outlined"
              sx={{
                background: "#fff",
                borderRadius: "16px",
                color: "#222222",

                "& .MuiOutlinedInput-root": {
                  "& fieldset": {
                    border: "none",
                    paddingLeft: "30px",
                    fontFamily: "var(--flex)",
                    color: "#222222",
                  },
                  "& .MuiOutlinedInput-input": {
                    paddingLeft: "42px",
                    color: "#22222280",
                    fontFamily: "var(--flex)",
                  },
                },

                "& .MuiInputLabel-root": {
                  fontFamily: "var(--flex)",
                  paddingLeft: "30px",
                  transform: "translate(14px, 16px) scale(1)",
                },

                "& .MuiInputLabel-root.Mui-focused, & .MuiInputLabel-root.MuiInputLabel-shrink":
                {
                  transform: "translate(14px, 1px) scale(0.75)",
                  color: "#22222280",
                },
              }}
            />
          </Box>
        </Box>

        <Box className={styles.field}>
          <TextField
            fullWidth
            label="Description"
            multiline
            rows={2}
            variant="outlined"
            inputProps={{ maxLength: 120 }}
            sx={{
              background: "#fff",
              borderRadius: "16px",
              color: "#222222",

              "& .MuiOutlinedInput-root": {
                "& fieldset": {
                  border: "none",
                  fontFamily: "var(--flex)",
                  color: "#222222",
                },
                "& .MuiOutlinedInput-input": {
                  fontFamily: "var(--flex)",
                },
              },

              "& .MuiInputLabel-root": {
                fontFamily: "var(--flex)",
                transform: "translate(14px, 16px) scale(1)",
              },

              "& .MuiInputLabel-root.Mui-focused, & .MuiInputLabel-root.MuiInputLabel-shrink":
              {
                transform: "translate(14px, 1px) scale(0.75)",
                color: "#22222280",
              },
            }}
          />
          <Box className={styles.counter}>120 symbols</Box>
        </Box>

        <Button className={styles.improve} onClick={() => setOpen(true)}>
          <span>Improve with AI</span>
          <Image
            width={18}
            height={18}
            alt="Improve icon"
            src={"/assets/svg/improve.svg"}
          />
        </Button>
        <Box className={styles.row}>
          <Box className={styles.inputWrap}>
            <Image
              src="/assets/svg/shop.svg"
              alt="user"
              width={16}
              height={16}
              className={styles.icon}
            />
            <FormControl
              fullWidth
              sx={{
                "& .MuiInputLabel-root": {
                  transform: "translate(14px, 16px) scale(1)",
                  paddingLeft: "35px",
                  fontFamily: "var(--flex)",
                  transition: "all 0.2s ease",
                },

                "& .MuiInputLabel-root.Mui-focused, & .MuiInputLabel-root.MuiInputLabel-shrink":
                {
                  transform: "translate(14px, 0px) scale(0.75)",
                  color: "#22222280",
                  fontFamily: "var(--flex)",
                  paddingLeft: "42px",
                },
              }}
            >
              <InputLabel>Service type</InputLabel>

              <Select
                displayEmpty
                value={service}
                onChange={(e) => setService(e.target.value)}
                IconComponent={KeyboardArrowDownIcon}
                MenuProps={{
                  disableScrollLock: true,
                }}
                sx={{
                  background: "#fff",
                  borderRadius: "16px",
                  fontFamily: "var(--flex)",
                  "& fieldset": {
                    border: "none",
                    fontFamily: "var(--flex)",
                  },
                  "& .MuiSelect-select": {
                    paddingLeft: "45px",
                    fontFamily: "var(--flex)",
                  },
                  "& .MuiMenuItem-root": {
                    fontFamily: "var(--flex)",
                  },
                  "& .MuiInputLabel-root": {
                    fontFamily: "var(--flex)",
                  },
                }}
              >
                <MenuItem
                  value="product"
                  sx={{
                    fontFamily: "var(--flex)",
                  }}
                >
                  Product
                </MenuItem>
                <MenuItem
                  value="service"
                  sx={{
                    fontFamily: "var(--flex)",
                  }}
                >
                  Service
                </MenuItem>
              </Select>
            </FormControl>
          </Box>
          <Box className={styles.inputWrap}>
            <Image
              src="/assets/svg/shop.svg"
              alt="user"
              width={16}
              height={16}
              className={styles.icon}
            />
            <FormControl
              fullWidth
              sx={{
                "& .MuiInputLabel-root": {
                  transform: "translate(14px, 16px) scale(1)",
                  paddingLeft: "35px",

                  transition: "all 0.2s ease",
                },

                "& .MuiInputLabel-root.Mui-focused, & .MuiInputLabel-root.MuiInputLabel-shrink":
                {
                  transform: "translate(14px, 0px) scale(0.75)",
                  color: "#22222280",
                  fontFamily: "var(--flex)",
                  paddingLeft: "42px",
                },
              }}
            >
              <InputLabel
                sx={{
                  fontFamily: "var(--flex)",
                }}
              >
                Seller type
              </InputLabel>

              <Select
                displayEmpty
                value={seller}
                onChange={(e) => setSeller(e.target.value)}
                IconComponent={KeyboardArrowDownIcon}
                MenuProps={{
                  disableScrollLock: true,
                }}
                sx={{
                  background: "#fff",
                  borderRadius: "16px",
                  fontFamily: "var(--flex)",
                  "& fieldset": {
                    border: "none",
                    fontFamily: "var(--flex)",
                  },
                  "& .MuiSelect-select": {
                    paddingLeft: "45px",
                    fontFamily: "var(--flex)",
                  },
                  "& .MuiMenuItem-root": {
                    fontFamily: "var(--flex)",
                  },
                  "& .MuiInputLabel-root": {
                    fontFamily: "var(--flex)",
                  },
                }}
              >
                <MenuItem
                  value="product"
                  sx={{
                    fontFamily: "var(--flex)",
                  }}
                >
                  Product
                </MenuItem>
                <MenuItem
                  value="service"
                  sx={{
                    fontFamily: "var(--flex)",
                  }}
                >
                  Service
                </MenuItem>
              </Select>
            </FormControl>
          </Box>
        </Box>
        <Box className={styles.row}>
          <Box className={styles.area}>
            <Box className={styles.inputWrap}>
              <Image
                src="/assets/svg/call.svg"
                alt="user"
                width={16}
                height={16}
                className={styles.icon}
              />
              <TextField
                fullWidth
                label="Contact Number"
                variant="outlined"
                sx={{
                  background: "#fff",
                  borderRadius: "16px",
                  color: "#222222",

                  "& .MuiOutlinedInput-root": {
                    "& fieldset": {
                      border: "none",
                      paddingLeft: "30px",
                      fontFamily: "var(--flex)",
                      color: "#222222",
                    },
                    "& .MuiOutlinedInput-input": {
                      paddingLeft: "42px",
                      color: "#22222280",
                      fontFamily: "var(--flex)",
                    },
                  },

                  "& .MuiInputLabel-root": {
                    fontFamily: "var(--flex)",
                    paddingLeft: "30px",
                    transform: "translate(14px, 16px) scale(1)",
                  },

                  "& .MuiInputLabel-root.Mui-focused, & .MuiInputLabel-root.MuiInputLabel-shrink":
                  {
                    transform: "translate(14px, 1px) scale(0.75)",
                    color: "#22222280",
                  },
                }}
              />
            </Box>
            <FormControlLabel
              control={
                <Checkbox
                  sx={{
                    color: "#22222214",
                    borderRadius: "6px",

                    "& .MuiSvgIcon-root": {
                      borderRadius: "6px",
                    },

                    "&.Mui-checked": {
                      color: "#005BFE",
                    },
                  }}
                />
              }
              label="Allow phone calls"
              sx={{
                "& .MuiFormControlLabel-label": {
                  fontFamily: "var(--flex)",
                  fontSize: "14px",
                  color: "#222222CC",
                },
              }}
            />
          </Box>
          <Box className={styles.area}>
            <Box className={styles.inputWrap}>
              <Image
                src="/assets/svg/messages-2.svg"
                alt="user"
                width={16}
                height={16}
                className={styles.icon}
              />
              <TextField
                fullWidth
                label="WhatsApp Number"
                variant="outlined"
                sx={{
                  background: "#fff",
                  borderRadius: "16px",
                  color: "#222222",

                  "& .MuiOutlinedInput-root": {
                    "& fieldset": {
                      border: "none",
                      paddingLeft: "30px",
                      fontFamily: "var(--flex)",
                      color: "#222222",
                    },
                    "& .MuiOutlinedInput-input": {
                      paddingLeft: "42px",
                      color: "#22222280",
                      fontFamily: "var(--flex)",
                    },
                  },

                  "& .MuiInputLabel-root": {
                    fontFamily: "var(--flex)",
                    paddingLeft: "30px",
                    transform: "translate(14px, 16px) scale(1)",
                  },

                  "& .MuiInputLabel-root.Mui-focused, & .MuiInputLabel-root.MuiInputLabel-shrink":
                  {
                    transform: "translate(14px, 1px) scale(0.75)",
                    color: "#22222280",
                  },
                }}
              />
            </Box>
            <FormControlLabel
              control={
                <Checkbox
                  sx={{
                    color: "#22222214",
                    borderRadius: "6px",

                    "& .MuiSvgIcon-root": {
                      borderRadius: "6px",
                    },

                    "&.Mui-checked": {
                      color: "#005BFE",
                    },
                  }}
                />
              }
              label="Allow WhatsApp messages"
              sx={{
                "& .MuiFormControlLabel-label": {
                  fontFamily: "var(--flex)",
                  fontSize: "14px",
                  color: "#222222CC",
                },
              }}
            />
          </Box>
          <Box className={styles.socials}>
            <Box className={styles.links}>
              <Image
                src="/assets/svg/attach-circle.svg"
                alt="user"
                width={16}
                height={16}
                className={styles.icon}
              />
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "baseline",
                  justifyContent: "start",
                  gap: "2px",
                }}
              >
                <p>Social media links</p>
                <button>Add</button>
                {/* elave olunan varsa sayi cixir */}
                {/* <button>2 links</button> */}
              </Box>
            </Box>
            <button className={styles.seenBtn} onClick={() => setSeeOpen(true)}>
              <Visibility />
            </button>
            <button className={styles.addBtn} onClick={() => setAddOpen(true)}>
              +
            </button>
          </Box>
        </Box>
        <Box className={styles.companyDetails}>
          <p>Company details</p>
          <Box className={styles.row}>
            <Box className={styles.inputWrap}>
              <TextField
                fullWidth
                label="Year Established"
                variant="outlined"
                sx={{
                  background: "#fff",
                  borderRadius: "16px",
                  color: "#222222",

                  "& .MuiOutlinedInput-root": {
                    "& fieldset": {
                      border: "none",
                      fontFamily: "var(--flex)",
                      color: "#222222",
                    },
                    "& .MuiOutlinedInput-input": {
                      color: "#22222280",
                      fontFamily: "var(--flex)",
                    },
                  },

                  "& .MuiInputLabel-root": {
                    fontFamily: "var(--flex)",
                    transform: "translate(14px, 16px) scale(1)",
                  },

                  "& .MuiInputLabel-root.Mui-focused, & .MuiInputLabel-root.MuiInputLabel-shrink":
                  {
                    transform: "translate(14px, 1px) scale(0.75)",
                    color: "#22222280",
                  },
                }}
              />
            </Box>
            <Box className={styles.inputWrap}>
              <TextField
                fullWidth
                label="License Number"
                variant="outlined"
                sx={{
                  background: "#fff",
                  borderRadius: "16px",
                  color: "#222222",

                  "& .MuiOutlinedInput-root": {
                    "& fieldset": {
                      border: "none",
                      fontFamily: "var(--flex)",
                      color: "#222222",
                    },
                    "& .MuiOutlinedInput-input": {
                      color: "#22222280",
                      fontFamily: "var(--flex)",
                    },
                  },

                  "& .MuiInputLabel-root": {
                    fontFamily: "var(--flex)",
                    transform: "translate(14px, 16px) scale(1)",
                  },

                  "& .MuiInputLabel-root.Mui-focused, & .MuiInputLabel-root.MuiInputLabel-shrink":
                  {
                    transform: "translate(14px, 1px) scale(0.75)",
                    color: "#22222280",
                  },
                }}
              />
            </Box>
          </Box>
          <Box className={styles.row}>
            <Box className={styles.inputWrap}>
              <FormControl
                fullWidth
                sx={{
                  "& .MuiInputLabel-root": {
                    transform: "translate(14px, 16px) scale(1)",
                    fontFamily: "var(--flex)",
                    transition: "all 0.2s ease",
                  },

                  "& .MuiInputLabel-root.Mui-focused, & .MuiInputLabel-root.MuiInputLabel-shrink":
                  {
                    transform: "translate(14px, 0px) scale(0.75)",
                    color: "#22222280",
                    fontFamily: "var(--flex)",
                  },
                }}
              >
                <InputLabel>Years of Experience</InputLabel>

                <Select
                  displayEmpty
                  value={years}
                  onChange={(e) => setYears(e.target.value)}
                  IconComponent={KeyboardArrowDownIcon}
                  MenuProps={{
                    disableScrollLock: true,
                  }}
                  sx={{
                    background: "#fff",
                    borderRadius: "16px",
                    fontFamily: "var(--flex)",
                    "& fieldset": {
                      border: "none",
                    },
                    "& .MuiSelect-select": {
                      fontFamily: "var(--flex)",
                    },
                    "& .MuiMenuItem-root": {
                      fontFamily: "var(--flex)",
                    },
                  }}
                >
                  <MenuItem
                    value="product"
                    sx={{
                      fontFamily: "var(--flex)",
                    }}
                  >
                    1-3 years
                  </MenuItem>
                  <MenuItem
                    value="service"
                    sx={{
                      fontFamily: "var(--flex)",
                    }}
                  >
                    5-10 years
                  </MenuItem>
                </Select>
              </FormControl>
            </Box>
            <Box className={styles.inputWrap}>
              <FormControl
                fullWidth
                sx={{
                  "& .MuiInputLabel-root": {
                    transform: "translate(14px, 16px) scale(1)",
                    transition: "all 0.2s ease",
                  },

                  "& .MuiInputLabel-root.Mui-focused, & .MuiInputLabel-root.MuiInputLabel-shrink":
                  {
                    transform: "translate(14px, 0px) scale(0.75)",
                    color: "#22222280",
                    fontFamily: "var(--flex)",
                  },
                }}
              >
                <InputLabel
                  sx={{
                    fontFamily: "var(--flex)",
                  }}
                >
                  Company Size
                </InputLabel>
                <Select
                  displayEmpty
                  value={size}
                  onChange={(e) => setSize(e.target.value)}
                  IconComponent={KeyboardArrowDownIcon}
                  MenuProps={{
                    disableScrollLock: true,
                  }}
                  sx={{
                    background: "#fff",
                    borderRadius: "16px",
                    fontFamily: "var(--flex)",
                    "& fieldset": {
                      border: "none",
                      fontFamily: "var(--flex)",
                    },
                    "& .MuiSelect-select": {
                      fontFamily: "var(--flex)",
                    },
                    "& .MuiMenuItem-root": {
                      fontFamily: "var(--flex)",
                    },
                    "& .MuiInputLabel-root": {
                      fontFamily: "var(--flex)",
                    },
                  }}
                >
                  <MenuItem
                    value="product"
                    sx={{
                      fontFamily: "var(--flex)",
                    }}
                  >
                    1-10
                  </MenuItem>
                  <MenuItem
                    value="service"
                    sx={{
                      fontFamily: "var(--flex)",
                    }}
                  >
                    50-100
                  </MenuItem>
                </Select>
              </FormControl>
            </Box>
          </Box>
          <Box className={styles.row}>
            <Box className={styles.inputWrap}>
              <TextField
                fullWidth
                label=" Working Hours"
                variant="outlined"
                sx={{
                  background: "#fff",
                  borderRadius: "16px",
                  color: "#222222",

                  "& .MuiOutlinedInput-root": {
                    "& fieldset": {
                      border: "none",
                      fontFamily: "var(--flex)",
                      color: "#222222",
                    },
                    "& .MuiOutlinedInput-input": {
                      color: "#22222280",
                      fontFamily: "var(--flex)",
                    },
                  },

                  "& .MuiInputLabel-root": {
                    fontFamily: "var(--flex)",
                    transform: "translate(14px, 16px) scale(1)",
                  },

                  "& .MuiInputLabel-root.Mui-focused, & .MuiInputLabel-root.MuiInputLabel-shrink":
                  {
                    transform: "translate(14px, 1px) scale(0.75)",
                    color: "#22222280",
                  },
                }}
              />
            </Box>
            <Box className={styles.inputWrap}>
              <FormControl
                fullWidth
                sx={{
                  "& .MuiInputLabel-root": {
                    transform: "translate(14px, 16px) scale(1)",
                    transition: "all 0.2s ease",
                  },

                  "& .MuiInputLabel-root.Mui-focused, & .MuiInputLabel-root.MuiInputLabel-shrink":
                  {
                    transform: "translate(14px, 0px) scale(0.75)",
                    color: "#22222280",
                    fontFamily: "var(--flex)",
                  },
                }}
              >
                <InputLabel
                  sx={{
                    fontFamily: "var(--flex)",
                  }}
                >
                  Country / City
                </InputLabel>
                <Select
                  displayEmpty
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  IconComponent={KeyboardArrowDownIcon}
                  MenuProps={{
                    disableScrollLock: true,
                  }}
                  sx={{
                    background: "#fff",
                    borderRadius: "16px",
                    fontFamily: "var(--flex)",
                    "& fieldset": {
                      border: "none",
                      fontFamily: "var(--flex)",
                    },
                    "& .MuiSelect-select": {
                      fontFamily: "var(--flex)",
                    },
                    "& .MuiMenuItem-root": {
                      fontFamily: "var(--flex)",
                    },
                    "& .MuiInputLabel-root": {
                      fontFamily: "var(--flex)",
                    },
                  }}
                >
                  <MenuItem
                    value="product"
                    sx={{
                      fontFamily: "var(--flex)",
                    }}
                  >
                    Italia / Roma
                  </MenuItem>
                  <MenuItem
                    value="service"
                    sx={{
                      fontFamily: "var(--flex)",
                    }}
                  >
                    Estonia / Tallinn
                  </MenuItem>
                </Select>
              </FormControl>
            </Box>
          </Box>
        </Box>
        <Button className={styles.saveBtn}>Save</Button>
      </Box>
      <ImproveModal open={open} onClose={() => setOpen(false)} />
      <SeeModal open={seeOpen} onClose={() => setSeeOpen(false)} />
      <AddModal open={addOpen} onClose={() => setAddOpen(false)} />
    </Box>
  );
};

export default Profile;
