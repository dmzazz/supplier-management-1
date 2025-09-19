"use client";

import { CheckSquareOutlined, EditOutlined, SaveOutlined } from "@ant-design/icons";
import { Button, Card, Input, Table, Tabs } from "antd";
import { useState } from "react";

export default function ConfigurationContent() {
  const [editingStages, setEditingStages] = useState(false);
  const [editingDetails, setEditingDetails] = useState(false);
  const [selectedStage, setSelectedStage] = useState("01: Supplier Creation");

  const stagesData = [
    {
      key: "1",
      id: "01",
      name: "Supplier Creation",
      stages: "01, 02, 03",
      active: true,
    },
    {
      key: "2",
      id: "02",
      name: "Supplier Assessment",
      stages: "01, 02, 03",
      active: true,
    },
    {
      key: "3",
      id: "03",
      name: "Block / Unblock Supplier",
      stages: "01, 02, 03",
      active: true,
    },
  ];

  const stageDetailsData = [
    {
      key: "1",
      id: "01",
      name: "Draft",
      sla: 24,
      uom: "hours",
      active: true,
    },
    {
      key: "2",
      id: "02",
      name: "In Review",
      sla: 24,
      uom: "hours",
      active: true,
    },
    {
      key: "3",
      id: "03",
      name: "In Assessment",
      sla: 24,
      uom: "hours",
      active: true,
    },
    {
      key: "4",
      id: "04",
      name: "Active",
      sla: null,
      uom: "hours",
      active: true,
    },
  ];

  const stagesColumns = [
    {
      title: "ID",
      dataIndex: "id",
      key: "id",
      width: 60,
    },
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
      render: (text: string) => <span style={{ color: "#000000", fontWeight: 500 }}>{text}</span>,
    },
    {
      title: "Stages",
      dataIndex: "stages",
      key: "stages",
    },
    {
      title: "Active",
      dataIndex: "active",
      key: "active",
      width: 80,
      render: () => <CheckSquareOutlined />,
    },
  ];

  const detailsColumns = [
    {
      title: "ID",
      dataIndex: "id",
      key: "id",
      width: 60,
    },
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "SLA",
      dataIndex: "sla",
      key: "sla",
      width: 80,
    },
    {
      title: "UoM",
      dataIndex: "uom",
      key: "uom",
      width: 80,
    },
    {
      title: "Active",
      dataIndex: "active",
      key: "active",
      width: 80,
      render: () => <CheckSquareOutlined />,
    },
  ];

  const tabItems = [
    {
      key: "stages",
      label: "Stages",
      children: (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Stages Table */}
            <div className="lg:col-span-2">
              <Card
                title="Stages"
                extra={
                  <Button type={editingStages ? "primary" : "default"} icon={editingStages ? <SaveOutlined /> : <EditOutlined />} onClick={() => setEditingStages(!editingStages)} size="small">
                    {editingStages ? "Save" : "Edit"} / Save
                  </Button>
                }
                className="h-fit"
              >
                <Table
                  columns={stagesColumns}
                  dataSource={stagesData}
                  pagination={false}
                  size="small"
                  rowSelection={{
                    type: "radio",
                    selectedRowKeys: ["1"],
                    onSelect: (record) => {
                      setSelectedStage(`${record.id}: ${record.name}`);
                    },
                  }}
                />
              </Card>
            </div>

            {/* Stage Details */}
            <div>
              <Card
                title="Stage's Detail"
                extra={
                  <Button type={editingDetails ? "primary" : "default"} icon={editingDetails ? <SaveOutlined /> : <EditOutlined />} onClick={() => setEditingDetails(!editingDetails)} size="small">
                    {editingDetails ? "Save" : "Edit"} / Save
                  </Button>
                }
                className="h-fit"
              >
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-2" style={{ color: "#000000" }}>
                    Stage Name
                  </label>
                  <Input value={selectedStage} disabled={!editingDetails} className="w-full" />
                </div>

                <Table columns={detailsColumns} dataSource={stageDetailsData} pagination={false} size="small" className="mb-4" />

                <div className="flex justify-between items-center pt-4 border-t" style={{ borderColor: "#e5e5e5" }}>
                  <span className="font-medium" style={{ color: "#000000" }}>
                    Total
                  </span>
                  <span className="font-medium">72 hours</span>
                </div>
              </Card>
            </div>
          </div>
        </>
      ),
    },
    {
      key: "workflows",
      label: "Workflows",
      children: (
        <>
          <div className="text-center py-12" style={{ color: "#666" }}>
            <p>Workflows configuration will be available here</p>
          </div>
        </>
      ),
    },
    {
      key: "others",
      label: "Others",
      children: (
        <>
          <div className="text-center py-12" style={{ color: "#666" }}>
            <p>Other configuration options will be available here</p>
          </div>
        </>
      ),
    },
  ];

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold mb-2" style={{ color: "#000000" }}>
          Configurations
        </h1>
      </div>

      <Tabs defaultActiveKey="stages" items={tabItems} className="w-full" />
    </div>
  );
}
