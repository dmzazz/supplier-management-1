import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Supplier List",
  description: "Supplier List",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return ( children );
}
