import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Supplier Management",
  description: "Supplier management",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (children);
}
