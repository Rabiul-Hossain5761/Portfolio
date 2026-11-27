import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import { Toaster } from "react-hot-toast";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


export const metadata = {
  metadataBase: new URL(
    "https://portfolio-three-neon-phdz3voyrj.vercel.app"
  ),

  title: {
    default: "Rabiul Hossain | Full-Stack Developer",
    template: "%s | Rabiul Hossain",
  },

  description:
    "I'm Rabiul Hossain, a Full-Stack Developer from Bangladesh. Explore my portfolio, web development projects, technical skills, and experience with modern web technologies.",

  keywords: [
    "Rabiul Hossain",
    "Rabiul Hossain Developer",
    "Full-Stack Developer",
    "Web Developer Bangladesh",
    "Next.js Developer",
    "React Developer",
    "MERN Stack Developer",
  ],

  authors: [{ name: "Rabiul Hossain" }],

  creator: "Rabiul Hossain",

  openGraph: {
    title: "Rabiul Hossain | Full-Stack Developer",
    description:
      "Explore the portfolio and projects of Rabiul Hossain, a Full-Stack Developer from Bangladesh.",
    url: "https://portfolio-three-neon-phdz3voyrj.vercel.app",
    siteName: "Rabiul Hossain Portfolio",
    locale: "en_US",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
  },
};


export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      
    >
      <body className="min-h-full flex flex-col">
        <Navbar/>
        {children}
        <Footer/>
        <Toaster position="top-right" />
      </body>
    </html>
  );
}
