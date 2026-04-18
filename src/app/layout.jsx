export const metadata = {
  title: "LearnHub — online courses & instructors",
  description: "LearnHub: courses, categories, and instructors powered by Next.js and MockAPI.",
};

import "@/styles/globals.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Providers from "@/components/Providers";
import Navbar from "@/components/Navbar";
import BootstrapClient from "@/components/BootstrapClient";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <Navbar />
          {children}
        </Providers>
        <BootstrapClient />
      </body>
    </html>
  );
}
