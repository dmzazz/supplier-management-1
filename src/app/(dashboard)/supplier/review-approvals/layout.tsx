import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Review and Approvals",
  description: "Review and Approvals",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (children);
}
