"use client";
import { Box } from "@mui/material";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Breadcrumbs() {
  const pathname = usePathname() || "";

  const paths = pathname.split("/").filter(Boolean);

  return (
    <Box className="container">
      <Box
        className="breadcrumbs"
        sx={{ display: "flex", alignItems: "center", gap: 1 }}
      >
        <Link href="/">Home</Link>

        {paths.map((path, index) => {
          const href = "/" + paths.slice(0, index + 1).join("/");

          return (
            <Box
              key={index}
              sx={{ display: "flex", alignItems: "center", gap: 1 }}
            >
              {/* arrow icon */}
              <svg width="12" height="12" viewBox="0 0 12 12">
                <path
                  d="M7.59984 5.24496L6.61484 4.25996L5.00984 2.65496C4.66984 2.31996 4.08984 2.55996 4.08984 3.03996V6.15496V8.95996C4.08984 9.43996 4.66984 9.67996 5.00984 9.33996L7.59984 6.74996C8.01484 6.33996 8.01484 5.65996 7.59984 5.24496Z"
                  fill="#222222"
                  fillOpacity="0.5"
                />
              </svg>

              {/* last item plain text */}
              {index === paths.length - 1 ? (
                <span>{decodeURIComponent(path)}</span>
              ) : (
                <Link href={href}>{decodeURIComponent(path)}</Link>
              )}
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}
