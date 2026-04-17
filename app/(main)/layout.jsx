import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";
import ActionButtons from "@/components/ActionButtons/ActionButtons";
import Statistics from "@/components/statistics/Statistics";

export const metadata = {
    title: "Aqua Store",
    description: "The Global B2B Marketplace for Pools, Spa & Water Technologies",
};

export default function MainLayout({ children }) {
    return (
        <>
            <Navbar />
            <ActionButtons />
            {children}
            <Statistics />
            <Footer />
        </>
    );
}
