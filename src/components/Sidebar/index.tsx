"use client";

import { Layout, Menu } from "antd";
import { CircleQuestionMarkIcon, CircleUserRoundIcon, LayoutDashboardIcon, SquareArrowOutUpRightIcon, UsersRoundIcon } from "lucide-react";
import { useRouter, usePathname } from "next/navigation";
import { FC, useMemo } from "react";

const { Sider } = Layout;

const Sidebar: FC = () => {
  const router = useRouter();
  const pathname = usePathname();

  // mapping path ke key
  const pathToKey: Record<string, string> = {
    "/": "1",
    "/supplier": "2",
    "/supplier/supplier-list": "3",
    "/supplier/review-approvals": "4",
    "/supplier/configurations": "5",
    "/funnel": "6",
  };

  // cari key sesuai path
  const selectedKey = useMemo(() => {
    return pathToKey[pathname] ?? "1";
  }, [pathname]);

  const listTopNavigation = [
    {
      key: "1",
      icon: <LayoutDashboardIcon size={18} />,
      label: "Dashboard",
      onClick: () => router.push("/"),
    },
    {
      key: "sub1",
      icon: <UsersRoundIcon size={18} />,
      label: "Supplier Management",
      children: [
        {
          key: "2",
          label: "Dashboard",
          onClick: () => router.push("/supplier"),
        },
        {
          key: "3",
          label: "Supplier List",
          onClick: () => router.push("/supplier/supplier-list"),
        },
        {
          key: "4",
          label: "Review & Approvals",
          onClick: () => router.push("/supplier/review-approvals"),
        },
        {
          key: "5",
          label: "Configurations",
          onClick: () => router.push("/supplier/configurations"),
        },
      ],
    },
    {
      key: "6",
      icon: <SquareArrowOutUpRightIcon size={18} />,
      label: "Funnel Management",
      onClick: () => router.push("/funnel"),
    },
  ];

  const listBottomNavigation = [
    {
      key: "7",
      icon: <CircleQuestionMarkIcon size={18} />,
      label: "Help & Support",
    },
    {
      key: "8",
      icon: <CircleUserRoundIcon size={18} />,
      label: <span style={{ color: "red" }}>John Doe</span>,
    },
  ];

  return (
    <Sider theme="light" trigger={null} width={250} className="min-h-screen fixed">
      <div className="text-2xl px-5 py-3">Alisa</div>
      <hr />
      <Menu theme="light" mode="inline" selectedKeys={[selectedKey]} items={listTopNavigation} className="h-[78%]" />
      <hr />
      <Menu theme="light" mode="inline" items={listBottomNavigation} />
    </Sider>
  );
};

export default Sidebar;
