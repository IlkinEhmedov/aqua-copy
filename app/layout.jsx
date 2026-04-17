import {
  Google_Sans_Code,
  Google_Sans_Flex,
  Inter,
  Poppins,
  Stack_Sans_Text,
} from "next/font/google";
import "./globals.css";

const textSans = Stack_Sans_Text({
  variable: "--text",
  subsets: ["latin"],
});

const flexSans = Google_Sans_Flex({
  variable: "--flex",
  subsets: ["latin"],
});
const CodeSans = Google_Sans_Code({
  variable: "--code",
  subsets: ["latin"],
});

const textInter = Inter({
  variable: "--inter",
  subsets: ["latin"],
});
const poppinsFont = Poppins({
  variable: "--poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "Aqua Store",
  description: "The Global B2B Marketplace for Pools, Spa & Water Technologies",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${textSans.variable} ${flexSans.variable} ${CodeSans.variable} ${textInter.variable} ${poppinsFont.variable}`}
    >
      <body>
        {children}
      </body>
    </html>
  );
}
