export const products = [
  {
    id: 1,
    title: "Water Filtration Systems",
    price: 149.99,
    type: "Product",
    rating: 4.0,
    comments: 1256,
    location: "Dubai, Al Quoz",
    date: "10-11-2025",
    vip: true,
    status: "active",
    image: "/assets/images/prods/1.png",

    seller: {
      id: 101,
      name: "Aqua Solutions",
      completedProjects: {
        total: 12,
        projectDetails: {
          description:
            "Installed advanced water filtration systems for residential and commercial use.",
          duration: "2 weeks",
          client: "Dubai Mall",
        },
      },
    },
  },
  {
    id: 2,
    title: "Smartphone Cases",
    price: 89.99,
    type: "Service",
    rating: 4.5,
    comments: 2045,
    location: "New York, Brooklyn",
    date: "09-15-2024",
    vip: true,
    status: "pending",
    image: "/assets/images/prods/2.jpg",

    seller: {
      id: 102,
      name: "Case Studio",
      completedProjects: {
        total: 30,
        projectDetails: {
          description:
            "Custom-designed protective smartphone cases for brands and individuals.",
          duration: "5 days",
          client: "Local Retailers",
        },
      },
    },
  },
  {
    id: 3,
    title: "Winter Jackets",
    price: 199.99,
    type: "Service",
    rating: 4.8,
    comments: 3112,
    location: "London, Camden",
    date: "12-01-2023",
    vip: false,
    status: "active",
    image: "/assets/images/prods/3.jpg",

    seller: {
      id: 103,
      name: "Urban Wear",
      completedProjects: {
        total: 18,
        projectDetails: {
          description:
            "Manufactured high-quality winter jackets for seasonal collections.",
          duration: "1 month",
          client: "Fashion Stores UK",
        },
      },
    },
  },
  {
    id: 4,
    title: "Wireless Earbuds",
    price: 29.99,
    type: "Product",
    rating: 4.2,
    comments: 1800,
    location: "Tokyo, Shibuya",
    date: "03-21-2024",
    vip: true,
    status: "rejected",
    image: "/assets/images/prods/4.jpg",

    seller: {
      id: 104,
      name: "SoundTech",
      completedProjects: {
        total: 25,
        projectDetails: {
          description:
            "Delivered wireless audio solutions with noise cancellation technology.",
          duration: "10 days",
          client: "Electronics Retail Chain",
        },
      },
    },
  },
  {
    id: 5,
    title: "Smart Home Devices",
    price: 349.99,
    type: "Product",
    rating: 4.9,
    comments: 940,
    location: "Los Angeles, Hollywood",
    date: "06-30-2025",
    vip: true,
    status: "deactivated",
    image: "/assets/images/prods/5.jpg",

    seller: {
      id: 105,
      name: "SmartLiving",
      completedProjects: {
        total: 40,
        projectDetails: {
          description: "Implemented full smart home automation systems.",
          duration: "3 weeks",
          client: "Luxury Villas LA",
        },
      },
    },
  },
];