import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: {
    default: "HRMS — Human Resource Management System",
    template: "%s | HRMS",
  },
  description:
    "A production-ready Human Resource Management System for managing employees, attendance, leave, payroll, and recruitment.",
  keywords: [
    "HRMS",
    "HR Management",
    "Employee Management",
    "Payroll",
    "Attendance",
    "Leave Management",
  ],
  authors: [{ name: "HRMS Team" }],
  robots: "noindex, nofollow",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className="h-full"
    >
      <body className="min-h-full antialiased bg-background text-foreground">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
