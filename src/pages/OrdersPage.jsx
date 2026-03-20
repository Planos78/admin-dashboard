import { useState, useMemo } from 'react';
import {
  Table,
  Tag,
  Typography,
  Space,
  Select,
  Input,
  Row,
  Col,
  Card,
  Statistic,
  Button,
  DatePicker,
  Tooltip,
} from 'antd';
import {
  SearchOutlined,
  ReloadOutlined,
  EyeOutlined,
  DollarOutlined,
  ShoppingCartOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
} from '@ant-design/icons';
import { orders as initialOrders } from '../data/mockData';

const { Title, Text } = Typography;

const statusConfig = {
  Delivered: { color: 'green', icon: <CheckCircleOutlined /> },
  Processing: { color: 'blue', icon: <ClockCircleOutlined /> },
  Shipped: { color: 'cyan', icon: <ShoppingCartOutlined /> },
  Pending: { color: 'orange', icon: <ClockCircleOutlined /> },
  Cancelled: { color: 'red', icon: <ClockCircleOutlined /> },
};

function OrdersPage() {
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState(null);
  const [paymentFilter, setPaymentFilter] = useState(null);

  const filteredData = useMemo(() => {
    return initialOrders.filter((order) => {
      const matchesSearch =
        !searchText ||
        order.id.toLowerCase().includes(searchText.toLowerCase()) ||
        order.customer.toLowerCase().includes(searchText.toLowerCase()) ||
        order.email.toLowerCase().includes(searchText.toLowerCase());
      const matchesStatus = !statusFilter || order.status === statusFilter;
      const matchesPayment =
        !paymentFilter || order.paymentMethod === paymentFilter;
      return matchesSearch && matchesStatus && matchesPayment;
    });
  }, [searchText, statusFilter, paymentFilter]);

  const handleReset = () => {
    setSearchText('');
    setStatusFilter(null);
    setPaymentFilter(null);
  };

  // Summary stats
  const totalRevenue = initialOrders
    .filter((o) => o.status !== 'Cancelled')
    .reduce((sum, o) => sum + o.total, 0);
  const deliveredCount = initialOrders.filter(
    (o) => o.status === 'Delivered'
  ).length;
  const pendingCount = initialOrders.filter(
    (o) => o.status === 'Pending' || o.status === 'Processing'
  ).length;

  const columns = [
    {
      title: 'Order ID',
      dataIndex: 'id',
      key: 'id',
      width: 120,
      render: (id) => (
        <Text strong style={{ color: '#1677ff', fontSize: 14 }}>
          {id}
        </Text>
      ),
      sorter: (a, b) => a.id.localeCompare(b.id),
    },
    {
      title: 'Customer',
      key: 'customer',
      render: (_, record) => (
        <div>
          <Text strong style={{ display: 'block', fontSize: 14 }}>
            {record.customer}
          </Text>
          <Text type="secondary" style={{ fontSize: 12 }}>
            {record.email}
          </Text>
        </div>
      ),
      sorter: (a, b) => a.customer.localeCompare(b.customer),
    },
    {
      title: 'Date',
      dataIndex: 'date',
      key: 'date',
      width: 120,
      sorter: (a, b) => new Date(a.date) - new Date(b.date),
      defaultSortOrder: 'descend',
    },
    {
      title: 'Items',
      dataIndex: 'items',
      key: 'items',
      width: 80,
      align: 'center',
      render: (items) => (
        <Tag>{items} item{items > 1 ? 's' : ''}</Tag>
      ),
    },
    {
      title: 'Total',
      dataIndex: 'total',
      key: 'total',
      width: 120,
      render: (total) => (
        <Text strong style={{ fontSize: 15 }}>
          ${total.toFixed(2)}
        </Text>
      ),
      sorter: (a, b) => a.total - b.total,
    },
    {
      title: 'Payment',
      dataIndex: 'paymentMethod',
      key: 'paymentMethod',
      width: 130,
      render: (method) => <Tag>{method}</Tag>,
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      width: 130,
      render: (status) => {
        const config = statusConfig[status] || {};
        return (
          <Tag color={config.color} icon={config.icon}>
            {status}
          </Tag>
        );
      },
      filters: [
        { text: 'Delivered', value: 'Delivered' },
        { text: 'Processing', value: 'Processing' },
        { text: 'Shipped', value: 'Shipped' },
        { text: 'Pending', value: 'Pending' },
        { text: 'Cancelled', value: 'Cancelled' },
      ],
      onFilter: (value, record) => record.status === value,
    },
    {
      title: 'Action',
      key: 'action',
      width: 80,
      render: () => (
        <Tooltip title="View Details">
          <Button
            type="text"
            icon={<EyeOutlined />}
            style={{ color: '#1677ff' }}
          />
        </Tooltip>
      ),
    },
  ];

  return (
    <div className="page-container">
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 24,
        }}
      >
        <div>
          <Title level={3} style={{ margin: 0 }}>
            Orders Management
          </Title>
          <Text type="secondary">
            Track and manage customer orders
          </Text>
        </div>
      </div>

      {/* Summary Cards */}
      <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
        <Col xs={24} sm={8}>
          <Card bordered={false}>
            <Statistic
              title="Total Revenue"
              value={totalRevenue}
              precision={2}
              prefix={<DollarOutlined />}
              valueStyle={{ color: '#722ed1', fontWeight: 600 }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card bordered={false}>
            <Statistic
              title="Delivered Orders"
              value={deliveredCount}
              prefix={<CheckCircleOutlined />}
              valueStyle={{ color: '#52c41a', fontWeight: 600 }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card bordered={false}>
            <Statistic
              title="Pending / Processing"
              value={pendingCount}
              prefix={<ClockCircleOutlined />}
              valueStyle={{ color: '#faad14', fontWeight: 600 }}
            />
          </Card>
        </Col>
      </Row>

      {/* Filters */}
      <Card bordered={false} style={{ marginBottom: 16 }}>
        <Row gutter={[16, 16]} align="middle">
          <Col xs={24} sm={8}>
            <Input
              placeholder="Search by order ID, customer, or email..."
              prefix={<SearchOutlined style={{ color: '#bfbfbf' }} />}
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              allowClear
            />
          </Col>
          <Col xs={12} sm={5}>
            <Select
              placeholder="Status"
              value={statusFilter}
              onChange={setStatusFilter}
              allowClear
              style={{ width: '100%' }}
              options={[
                { value: 'Delivered', label: 'Delivered' },
                { value: 'Processing', label: 'Processing' },
                { value: 'Shipped', label: 'Shipped' },
                { value: 'Pending', label: 'Pending' },
                { value: 'Cancelled', label: 'Cancelled' },
              ]}
            />
          </Col>
          <Col xs={12} sm={5}>
            <Select
              placeholder="Payment Method"
              value={paymentFilter}
              onChange={setPaymentFilter}
              allowClear
              style={{ width: '100%' }}
              options={[
                { value: 'Credit Card', label: 'Credit Card' },
                { value: 'PayPal', label: 'PayPal' },
                { value: 'Debit Card', label: 'Debit Card' },
              ]}
            />
          </Col>
          <Col xs={24} sm={6}>
            <Space>
              <Button icon={<ReloadOutlined />} onClick={handleReset}>
                Reset
              </Button>
              <Text type="secondary" style={{ fontSize: 13 }}>
                {filteredData.length} order(s)
              </Text>
            </Space>
          </Col>
        </Row>
      </Card>

      {/* Table */}
      <Table
        columns={columns}
        dataSource={filteredData}
        rowKey="id"
        pagination={{
          pageSize: 5,
          showSizeChanger: true,
          showTotal: (total, range) =>
            `${range[0]}-${range[1]} of ${total} orders`,
        }}
        style={{ background: '#fff', borderRadius: 8 }}
        scroll={{ x: 900 }}
      />
    </div>
  );
}

export default OrdersPage;
