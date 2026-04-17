import Sidebar from "@/components/Sidebar/sidebar";
import styles from "./dashboard.module.scss";
import { Grid } from "@mui/system";
import Breadcrumbs from "@/components/Breadcrumb";
import Statistics from "@/components/statistics/Statistics";
import Footer from "@/components/footer/Footer";
import { Box } from "@mui/material";

export default function DashboardLayout({ children }) {
  return (
    <>
      <Breadcrumbs />
      <Grid container spacing={2} className={`container`}>
        <Grid size={{ lg: 2.5 }}>
          <aside>
            <Sidebar />
          </aside>
        </Grid>

        <Grid size={{ lg: 9.5 }}>
          <main className={styles.content}>{children}</main>
        </Grid>
      </Grid>
      <Box className="container">
        
      </Box>
      
    </>
  );
}
