"use client";

import { Card, Row, Col, Statistic, Button, Input, Select, Table, Tag, Space, Typography } from "antd";
import { PlusOutlined, ExportOutlined, AppstoreOutlined, BarsOutlined, ArrowUpOutlined, ArrowDownOutlined } from "@ant-design/icons";
import type { ColumnsType } from "antd/es/table";

const { Title } = Typography;
const { Search } = Input;

interface SupplierData {
  key: string;
  name: string;
  code: string;
  type: string;
  address: string;
  contact: string;
  status: "Active" | "In Progress" | "Blocked";
}

const supplierData: SupplierData[] = [
  {
    key: "1",
    name: "PT Setroom Indonesia",
    code: "STRM 63000012",
    type: "Setroom",
    address: "Jakarta, Indonesia",
    contact: "Albert Einstein",
    status: "Active",
  },
  {
    key: "2",
    name: "PT Suka Suka",
    code: "SKSK 41000013",
    type: "Sukasuka",
    address: "Bandung, Indonesia",
    contact: "James Lee",
    status: "In Progress",
  },
  {
    key: "3",
    name: "PT Angin Ribut",
    code: "ARIB 41000014",
    type: "Angin",
    address: "Denpasar, Indonesia",
    contact: "Maria Chen",
    status: "Blocked",
  },
];

const columns: ColumnsType<SupplierData> = [
  {
    title: "#",
    dataIndex: "key",
    width: 50,
  },
  {
    title: "Name",
    dataIndex: "name",
    render: (text, record) => (
      <div>
        <div style={{ fontWeight: 500 }}>{text}</div>
        <div style={{ fontSize: "12px", color: "#666" }}>
          {record.code} ({record.type})
        </div>
      </div>
    ),
  },
  {
    title: "Address",
    dataIndex: "address",
  },
  {
    title: "Contact",
    dataIndex: "contact",
  },
  {
    title: "Status",
    dataIndex: "status",
    render: (status: string) => {
      let color = "default";
      if (status === "Active") color = "green";
      if (status === "In Progress") color = "orange";
      if (status === "Blocked") color = "red";

      return <Tag color={color}>{status}</Tag>;
    },
  },
];

const SupplierList = () => {
  return (
    <div>
      <div className="flex justify-between items-center">
        <Title level={2} className="m-0">
          Supplier List
        </Title>
        <Button type="primary" icon={<PlusOutlined />}>
          New Supplier
        </Button>
      </div>

      <Row gutter={16} className="mb-5">
        <Col span={6}>
          <Card>
            <Statistic
              title="Total Supplier"
              value={1869}
              suffix={
                <div className="text-xs text-green-500">
                  <ArrowUpOutlined /> +3% vs last year
                </div>
              }
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="New Supplier"
              value={27}
              suffix={
                <div className="text-xs text-green-500">
                  <ArrowUpOutlined /> +17% vs Last Year
                </div>
              }
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Avg Cost per Supplier"
              value="Rp 320.3 Mn"
              suffix={
                <div className="text-xs text-red-500">
                  <ArrowDownOutlined /> -1% vs Last Year
                </div>
              }
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Blocked Supplier"
              value={31}
              suffix={
                <div className="text-xs text-red-500">
                  <ArrowDownOutlined /> -4% vs Last Year
                </div>
              }
            />
          </Card>
        </Col>
      </Row>

      <Card style={{ marginBottom: "16px" }}>
        <Row gutter={16} align="middle">
          <Col flex="auto">
            <Search placeholder="Search Customer" allowClear style={{ width: "100%" }} />
          </Col>
          <Col>
            <Select defaultValue="Active" style={{ width: 120 }}>
              <Select.Option value="Active">Active</Select.Option>
              <Select.Option value="In Progress">In Progress</Select.Option>
              <Select.Option value="Blocked">Blocked</Select.Option>
            </Select>
          </Col>
          <Col>
            <Space>
              <Button icon={<ExportOutlined />}>Export</Button>
              <Button icon={<AppstoreOutlined />} />
              <Button icon={<BarsOutlined />} />
            </Space>
          </Col>
        </Row>
      </Card>

      <Card>
        <Table
          columns={columns}
          dataSource={supplierData}
          pagination={{
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} items`,
          }}
          rowSelection={{
            type: "checkbox",
          }}
        />
      </Card>
    </div>
  );
};

export default SupplierList;
