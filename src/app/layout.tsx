import "@/lib/fontawesome";
import "../styles/global.css";

import ReactQueryProvider from "@/lib/react-query-provider";
import { Poppins } from "next/font/google";
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"], // Choose what you need
  variable: "--font-poppins", // Optional if using Tailwind or CSS var
});
export const metadata = {
  title: {
    default: "CarePortal | Care that puts you first",
    template: "%s | CarePortal",
  },
  description:
    "Find a doctor, explore medical services, and book your next appointment with CarePortal.",
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.className} scroll-smooth scroll-pt-24 motion-reduce:scroll-auto`}>
      <body className={`${poppins.variable} bg-[#fbfcfa] font-sans leading-relaxed text-blue-900 antialiased selection:bg-[#cce7dc] [&_:focus-visible]:outline-2 [&_:focus-visible]:outline-offset-4 [&_:focus-visible]:outline-blue-400 [&_h1]:text-balance [&_h2]:text-balance [&_h3]:text-balance`}>
        <ReactQueryProvider>{children}</ReactQueryProvider>
      </body>
    </html>
  );
}
