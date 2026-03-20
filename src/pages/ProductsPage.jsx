import { useState, useMemo } from 'react';
import {
  Table,
  Button,
  Modal,
  Form,
  Input,
  InputNumber,
  Select,
  Space,
  Tag,
  Typography,
  Popconfirm,
  message,
  Row,
  Col,
  Card,
  Tooltip,
  Image,
} from 'antd';
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  SearchOutlined,
  ShoppingOutlined,
  ReloadOutlined,
  PictureOutlined,
} from '@ant-design/icons';
import { products as initialProducts } from '../data/mockData';

const { Title, Text } = Typography;

const statusColors = {
  'In Stock': 'green',
  'Low Stock': 'orange',
  'Out of Stock': 'red',
};

const categories = ['Electronics', 'Clothing', 'Accessories', 'Footwear', 'Fitness', 'Home'];

function ProductsPage() {
  const [dataSource, setDataSource] = useState(initialProducts);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [searchText, setSearchText] = useState('');
  const [categoryFilter, setCategoryFilter] = useState(null);
  const [statusFilter, setStatusFilter] = useState(null);
  const [form] = Form.useForm();
  const [messageApi, contextHolder] = message.useMessage();

  const filteredData = useMemo(() => {
    return dataSource.filter((product) => {
      const matchesSearch =
        !searchText ||
        product.name.toLowerCase().includes(searchText.toLowerCase());
      const matchesCategory =
        !categoryFilter || product.category === categoryFilter;
      const matchesStatus = !statusFilter || product.status === statusFilter;
      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [dataSource, searchText, categoryFilter, statusFilter]);

  const handleAdd = () => {
    setEditingProduct(null);
    form.resetFields();
    setIsModalOpen(true);
  };

  const handleEdit = (record) => {
    setEditingProduct(record);
    form.setFieldsValue(record);
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    setDataSource((prev) => prev.filter((product) => product.id !== id));
    messageApi.success('Product deleted successfully');
  };

  const getStatusFromStock = (stock) => {
    if (stock === 0) return 'Out of Stock';
    if (stock <= 50) return 'Low Stock';
    return 'In Stock';
  };

  const handleModalOk = () => {
    form.validateFields().then((values) => {
      const status = getStatusFromStock(values.stock);
      if (editingProduct) {
        setDataSource((prev) =>
          prev.map((product) =>
            product.id === editingProduct.id
              ? { ...product, ...values, status }
              : product
          )
        );
        messageApi.success('Product updated successfully');
      } else {
        const newProduct = {
          ...values,
          id: Math.max(...dataSource.map((p) => p.id), 0) + 1,
          status,
          image: null,
        };
        setDataSource((prev) => [...prev, newProduct]);
        messageApi.success('Product created successfully');
      }
      setIsModalOpen(false);
      form.resetFields();
    });
  };

  const handleModalCancel = () => {
    setIsModalOpen(false);
    form.resetFields();
  };

  const handleReset = () => {
    setSearchText('');
    setCategoryFilter(null);
    setStatusFilter(null);
  };

  const columns = [
    {
      title: 'Product',
      key: 'product',
      render: (_, record) => (
        <Space>
          <div className="product-image-placeholder">
            <PictureOutlined />
          </div>
          <div>
            <Text strong style={{ display: 'block', fontSize: 14 }}>
              {record.name}
            </Text>
            <Tag style={{ fontSize: 11 }}>{record.category}</Tag>
          </div>
        </Space>
      ),
      sorter: (a, b) => a.name.localeCompare(b.name),
    },
    {
      title: 'Price',
      dataIndex: 'price',
      key: 'price',
      width: 120,
      render: (price) => (
        <Text strong style={{ color: '#1677ff', fontSize: 15 }}>
          ${price.toFixed(2)}
        </Text>
      ),
      sorter: (a, b) => a.price - b.price,
    },
    {
      title: 'Stock',
      dataIndex: 'stock',
      key: 'stock',
      width: 100,
      render: (stock) => (
        <Text
          style={{
            color: stock === 0 ? '#ff4d4f' : stock <= 50 ? '#faad14' : '#262626',
            fontWeight: 500,
          }}
        >
          {stock}
        </Text>
      ),
      sorter: (a, b) => a.stock - b.stock,
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      width: 130,
      render: (status) => <Tag color={statusColors[status]}>{status}</Tag>,
    },
    {
      title: 'Actions',
      key: 'actions',
      width: 150,
      render: (_, record) => (
        <Space>
          <Tooltip title="Edit">
            <Button
              type="text"
              icon={<EditOutlined />}
              onClick={() => handleEdit(record)}
              style={{ color: '#1677ff' }}
            />
          </Tooltip>
          <Popconfirm
            title="Delete Product"
            description={`Are you sure you want to delete "${record.name}"?`}
            onConfirm={() => handleDelete(record.id)}
            okText="Yes"
            cancelText="No"
            okButtonProps={{ danger: true }}
          >
            <Tooltip title="Delete">
              <Button type="text" icon={<DeleteOutlined />} danger />
            </Tooltip>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div className="page-container">
      {contextHolder}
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
            Products Management
          </Title>
          <Text type="secondary">
            Manage your product inventory, pricing, and stock levels
          </Text>
        </div>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={handleAdd}
          size="large"
        >
          Add Product
        </Button>
      </div>

      {/* Summary Cards */}
      <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
        <Col xs={8}>
          <Card bordered={false} size="small">
            <Text type="secondary" style={{ fontSize: 12 }}>Total Products</Text>
            <Title level={4} style={{ margin: '4px 0 0' }}>{dataSource.length}</Title>
          </Card>
        </Col>
        <Col xs={8}>
          <Card bordered={false} size="small">
            <Text type="secondary" style={{ fontSize: 12 }}>In Stock</Text>
            <Title level={4} style={{ margin: '4px 0 0', color: '#52c41a' }}>
              {dataSource.filter((p) => p.status === 'In Stock').length}
            </Title>
          </Card>
        </Col>
        <Col xs={8}>
          <Card bordered={false} size="small">
            <Text type="secondary" style={{ fontSize: 12 }}>Out of Stock</Text>
            <Title level={4} style={{ margin: '4px 0 0', color: '#ff4d4f' }}>
              {dataSource.filter((p) => p.status === 'Out of Stock').length}
            </Title>
          </Card>
        </Col>
      </Row>

      {/* Filters */}
      <Card bordered={false} style={{ marginBottom: 16 }}>
        <Row gutter={[16, 16]} align="middle">
          <Col xs={24} sm={8}>
            <Input
              placeholder="Search products..."
              prefix={<SearchOutlined style={{ color: '#bfbfbf' }} />}
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              allowClear
            />
          </Col>
          <Col xs={12} sm={5}>
            <Select
              placeholder="Category"
              value={categoryFilter}
              onChange={setCategoryFilter}
              allowClear
              style={{ width: '100%' }}
              options={categories.map((c) => ({ value: c, label: c }))}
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
                { value: 'In Stock', label: 'In Stock' },
                { value: 'Low Stock', label: 'Low Stock' },
                { value: 'Out of Stock', label: 'Out of Stock' },
              ]}
            />
          </Col>
          <Col xs={24} sm={6}>
            <Space>
              <Button icon={<ReloadOutlined />} onClick={handleReset}>
                Reset
              </Button>
              <Text type="secondary" style={{ fontSize: 13 }}>
                {filteredData.length} product(s)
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
            `${range[0]}-${range[1]} of ${total} products`,
        }}
        style={{ background: '#fff', borderRadius: 8 }}
      />

      {/* Add/Edit Modal */}
      <Modal
        title={editingProduct ? 'Edit Product' : 'Add New Product'}
        open={isModalOpen}
        onOk={handleModalOk}
        onCancel={handleModalCancel}
        okText={editingProduct ? 'Save Changes' : 'Create Product'}
        width={560}
        destroyOnClose
      >
        <Form
          form={form}
          layout="vertical"
          style={{ marginTop: 16 }}
        >
          {/* Image placeholder area */}
          <div
            style={{
              width: '100%',
              height: 120,
              background: '#fafafa',
              border: '2px dashed #d9d9d9',
              borderRadius: 8,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 16,
              color: '#bfbfbf',
            }}
          >
            <PictureOutlined style={{ fontSize: 32 }} />
            <Text type="secondary" style={{ marginTop: 8, fontSize: 13 }}>
              Product image placeholder
            </Text>
          </div>

          <Form.Item
            name="name"
            label="Product Name"
            rules={[
              { required: true, message: 'Please enter the product name' },
            ]}
          >
            <Input placeholder="Enter product name" />
          </Form.Item>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="category"
                label="Category"
                rules={[
                  { required: true, message: 'Please select a category' },
                ]}
              >
                <Select
                  placeholder="Select category"
                  options={categories.map((c) => ({ value: c, label: c }))}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="price"
                label="Price ($)"
                rules={[
                  { required: true, message: 'Please enter the price' },
                ]}
              >
                <InputNumber
                  placeholder="0.00"
                  min={0}
                  step={0.01}
                  precision={2}
                  style={{ width: '100%' }}
                  formatter={(value) =>
                    value ? `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',') : ''
                  }
                />
              </Form.Item>
            </Col>
          </Row>
          <Form.Item
            name="stock"
            label="Stock Quantity"
            rules={[
              { required: true, message: 'Please enter the stock quantity' },
            ]}
          >
            <InputNumber
              placeholder="Enter stock quantity"
              min={0}
              style={{ width: '100%' }}
            />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}

export default ProductsPage;
