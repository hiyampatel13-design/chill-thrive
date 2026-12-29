import "./css/style.css";
import { Inter, Poppins } from "next/font/google";
import ClientLayout from "./client-layout";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-poppins",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${poppins.variable} font-sans antialiased bg-[#E6F0FA] text-[#1E3A5F]`}>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
