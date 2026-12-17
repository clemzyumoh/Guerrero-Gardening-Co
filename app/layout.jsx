import { Inter, Rye } from "next/font/google";

//import { Inter } from "next/font/google";
import "./globals.css";

//const rye = Rye({ weight: "400", subsets: ["latin"], variable: "--font-western" });
// ...
<html lang="en" className={`${inter.variable} ${rye.variable}`}></html>;
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const rye = Rye({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-western",
});

export const metadata = {
  title: {
    default: "Guerrero Gardening Co. | Landscaping, Yard Care and Hauling",
    template: "%s | Guerrero Gardening Co.",
  },
  description: "Landscaping, yard care and hauling services.",
};
export default function RootLayout({ children }) {
  return (
    
      <html lang="en" className={`${inter.variable} ${rye.variable}`}>

      <body>{children}</body>
    </html>
  );
}
