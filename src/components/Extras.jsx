"use client";
import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import Footer from "./Footer";
import MrZeros from "./MrZeros";
export function Shell({ children }) {
  const dash = usePathname().startsWith("/dashboard");
  return (<>{!dash && <Navbar />}{children}{!dash && <><Footer /><MrZeros /></>}</>);
}
