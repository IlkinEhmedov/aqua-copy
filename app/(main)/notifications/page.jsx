import Breadcrumbs from "@/components/Breadcrumb";
import Footer from "@/components/footer/Footer";
import Statistics from "@/components/statistics/Statistics";
import { Box } from "@mui/material";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import styles from "./page.module.scss";

const notifications = [
  {
    date: "22 May, 2026",
    items: [
      {
        id: 1,
        icon: "/assets/svg/crown.svg",
        title: "Listing Approved",
        desc: 'Your listing "Pool Chlorine Tablets 7" has been approved and is now live.',
        actions: [
          { label: "Cancel", href: "#" },
          { label: "View Listing", href: "#" },
        ],
        unread: true,
      },
      {
        id: 2,
        icon: "/assets/svg/crown.svg",
        title: "VIP Activated",
        desc: 'Your listing "Salt Chlorinator System" is now featured as VIP.',
        actions: [{ label: "View Listing", href: "#" }],
        unread: true,
      },
    ],
  },
  {
    date: "22 May, 2026",
    items: [
      {
        id: 3,
        icon: "/assets/svg/crown.svg",
        title: "Subscription Expiring Soon",
        desc: "Your Pro subscription will expire in 3 days.",
        actions: [{ label: "Renew Now", href: "#" }],
        unread: false,
      },
      {
        id: 4,
        icon: "/assets/svg/crown.svg",
        title: "Subscription Expiring Soon",
        desc: "Your Pro subscription will expire in 3 days.",
        actions: [{ label: "Renew Now", href: "#" }],
        unread: false,
      },
      {
        id: 5,
        icon: "/assets/svg/crown.svg",
        title: "New Listing in Pool Chemicals",
        desc: "A new listing has been added in a category you follow.",
        actions: [{ label: "View Listings", href: "#" }],
        unread: false,
      },
    ],
  },
];

const Notifications = () => {
  return (
    <Box>
      <Box className="container">
        <Breadcrumbs />

        <Box className={styles.notifications}>
          <Box className={styles.head}>
            <Box className={styles.headIcon}>
              <Image
                src="/assets/svg/notifications.svg"
                alt="notification"
                width={20}
                height={20}
              />
            </Box>
            <h1>Notifications</h1>
          </Box>

          {notifications.map((group, index) => (
            <Box key={index} className={styles.group}>
              <p className={styles.date}>{group.date}</p>

              <Box className={styles.list}>
                {group.items.map((item) => (
                  <Box key={item.id} className={styles.card}>
                    <Box className={styles.left}>
                      <Box className={styles.icon}>
                        <Image
                          src={item.icon}
                          alt={item.title}
                          width={18}
                          height={18}
                        />
                      </Box>

                      <Box className={styles.content}>
                        <h3>{item.title}</h3>
                        <p>{item.desc}</p>

                        <Box className={styles.actions}>
                          {item.actions.map((action, i) => {
                            let className = styles.primaryBtn;

                            if (action.label.toLowerCase().includes("cancel")) {
                              className = styles.cancelBtn;
                            }

                            return (
                              <Link
                                key={i}
                                href={action.href}
                                className={className}
                              >
                                {action.label}
                              </Link>
                            );
                          })}
                        </Box>
                      </Box>
                    </Box>

                    {item.unread && <span className={styles.dot}></span>}
                  </Box>
                ))}
              </Box>
            </Box>
          ))}
        </Box>

        
      </Box>

      
    </Box>
  );
};

export default Notifications;
