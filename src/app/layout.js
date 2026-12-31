import "./globals.css";
import { Shell } from "@/components/Extras";
export const metadata = { title: "RoktoSetu | Blood donation", icons: { icon: "/logo.svg" } };
export default function Layout({ children }) {
  return (<html lang="en" data-theme="light"><body suppressHydrationWarning><Shell>{children}</Shell></body></html>);
}
