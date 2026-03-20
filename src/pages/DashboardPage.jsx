import { Row, Col, Card, Statistic, List, Typography, Tag, Avatar, Progress, Space } from 'antd';
import {
  UserOutlined,
  ShoppingOutlined,
  ShoppingCartOutlined,
  DollarOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
  ClockCircleOutlined,
} from '@ant-design/icons';
import { dashboardStats, recentActivity, orders, products } from '../data/mockData';

const { Title, Text } = Typography;

const statCards = [
  {
    title: 'Total Users',
    value: dashboardStats.totalUsers,
    icon: <UserOutlined />,
    color: '#1677ff',
    bgColor: '#e6f4ff',
    trend: 12,
  },
  {
    title: 'Total Products',
    value: dashboardStats.totalProducts,
    icon: <ShoppingOutlined />,
    color: '#52c41a',
    bgColor: '#f6ffed',
    trend: 8,
  },
  {
    title: 'Total Orders',
    value: dashboardStats.totalOrders,
    icon: <ShoppingCartOutlined />,
    color: '#faad14',
    bgColor: '#fffbe6',
    trend: -3,
  },
  {
    title: 'Total Revenue',
    value: dashboardStats.totalRevenue,
    icon: <DollarOutlined />,
    color: '#722ed1',
    bgColor: '#f9f0ff',
    prefix: '$',
    precision: 2,
    trend: 15,
  },
];

const getActivityIcon = (type) => {
  const iconMap = {
    order: <ShoppingCartOutlined style={{ color: '#faad14' }} />,
    user: <UserOutlined style={{ color: '#1677ff' }} />,
    product: <ShoppingOutlined style={{ color: '#52c41a' }} />,
  };
  return iconMap[type] || <ClockCircleOutlined />;
};

const getOrderStatusColor = (status) => {
  const colorMap = {
    Delivered: 'green',
    Processing: 'blue',
    Shipped: 'cyan',
    Pending: 'orange',
    Cancelled: 'red',
  };
  return colorMap[status] || 'default';
};

function DashboardPage() {
  const recentOrders = orders.slice(0, 5);
  const lowStockProducts = products.filter(
    (p) => p.status === 'Low Stock' || p.status === 'Out of Stock'
  );

  return (
    <div className="page-container">
      <Title level={3} style={{ marginBottom: 24 }}>
        Dashboard Overview
      </Title>

      {/* Stat Cards */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        {statCards.map((stat, index) => (
          <Col xs={24} sm={12} lg={6} key={index}>
            <Card className="stat-card" bordered={false}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <Statistic
                    title={
                      <Text style={{ fontSize: 14, color: '#8c8c8c' }}>
                        {stat.title}
                      </Text>
                    }
                    value={stat.value}
                    prefix={stat.prefix}
                    precision={stat.precision}
                    valueStyle={{
                      fontSize: 28,
                      fontWeight: 600,
                      color: '#262626',
                    }}
                  />
                  <div style={{ marginTop: 8 }}>
                    {stat.trend > 0 ? (
                      <Text style={{ color: '#52c41a', fontSize: 13 }}>
                        <ArrowUpOutlined /> {stat.trend}% from last month
                      </Text>
                    ) : (
                      <Text style={{ color: '#ff4d4f', fontSize: 13 }}>
                        <ArrowDownOutlined /> {Math.abs(stat.trend)}% from last month
                      </Text>
                    )}
                  </div>
                </div>
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 12,
                    backgroundColor: stat.bgColor,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 22,
                    color: stat.color,
                  }}
                >
                  {stat.icon}
                </div>
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      <Row gutter={[16, 16]}>
        {/* Recent Activity */}
        <Col xs={24} lg={12}>
          <Card
            title={
              <span style={{ fontWeight: 600 }}>Recent Activity</span>
            }
            bordered={false}
            style={{ height: '100%' }}
          >
            <List
              itemLayout="horizontal"
              dataSource={recentActivity}
              renderItem={(item) => (
                <List.Item style={{ padding: '12px 0' }}>
                  <List.Item.Meta
                    avatar={
                      <Avatar
                        style={{
                          backgroundColor: '#f5f5f5',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                        icon={getActivityIcon(item.type)}
                      />
                    }
                    title={
                      <Text style={{ fontSize: 14 }}>{item.message}</Text>
                    }
                    description={
                      <Text type="secondary" style={{ fontSize: 12 }}>
                        <ClockCircleOutlined style={{ marginRight: 4 }} />
                        {item.time}
                      </Text>
                    }
                  />
                </List.Item>
              )}
            />
          </Card>
        </Col>

        {/* Recent Orders */}
        <Col xs={24} lg={12}>
          <Card
            title={
              <span style={{ fontWeight: 600 }}>Recent Orders</span>
            }
            bordered={false}
            style={{ height: '100%' }}
          >
            <List
              itemLayout="horizontal"
              dataSource={recentOrders}
              renderItem={(order) => (
                <List.Item
                  style={{ padding: '12px 0' }}
                  extra={
                    <Text strong style={{ fontSize: 14 }}>
                      ${order.total.toFixed(2)}
                    </Text>
                  }
                >
                  <List.Item.Meta
                    title={
                      <Space>
                        <Text style={{ fontSize: 14 }}>{order.id}</Text>
                        <Tag color={getOrderStatusColor(order.status)}>
                          {order.status}
                        </Tag>
                      </Space>
                    }
                    description={
                      <Text type="secondary" style={{ fontSize: 12 }}>
                        {order.customer} -- {order.date}
                      </Text>
                    }
                  />
                </List.Item>
              )}
            />
          </Card>
        </Col>
      </Row>

      {/* Low Stock Alert */}
      {lowStockProducts.length > 0 && (
        <Card
          title={
            <span style={{ fontWeight: 600, color: '#faad14' }}>
              Low Stock Alert
            </span>
          }
          bordered={false}
          style={{ marginTop: 16 }}
        >
          <Row gutter={[16, 16]}>
            {lowStockProducts.map((product) => (
              <Col xs={24} sm={12} md={8} key={product.id}>
                <Card size="small" bordered>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <Text strong style={{ fontSize: 14 }}>
                        {product.name}
                      </Text>
                      <br />
                      <Tag
                        color={product.stock === 0 ? 'red' : 'orange'}
                        style={{ marginTop: 4 }}
                      >
                        {product.stock === 0
                          ? 'Out of Stock'
                          : `${product.stock} remaining`}
                      </Tag>
                    </div>
                    <Progress
                      type="circle"
                      percent={Math.min((product.stock / 100) * 100, 100)}
                      size={48}
                      strokeColor={product.stock === 0 ? '#ff4d4f' : '#faad14'}
                      format={() => product.stock}
                    />
                  </div>
                </Card>
              </Col>
            ))}
          </Row>
        </Card>
      )}
    </div>
  );
}

export default DashboardPage;
