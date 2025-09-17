"use client";

import { Breadcrumb, Card, Typography, Form, Input, Button, message, Descriptions } from "antd";
import Link from "next/link";
import { MailOutlined, PhoneOutlined } from "@ant-design/icons";

const { Title, Paragraph } = Typography;

export default function Contact() {
  const [form] = Form.useForm();

  const onFinish = (values) => {
    message.success(`Thank you, ${values.name}! We have received your message.`);
    form.resetFields();
  };

  return (
    <>
      <Breadcrumb style={{ margin: "16px 0" }}>
        <Breadcrumb.Item>
          <Link href="/">Home</Link>
        </Breadcrumb.Item>
        <Breadcrumb.Item>Contact</Breadcrumb.Item>
      </Breadcrumb>

      <Card
        style={{
          maxWidth: 900,
          margin: "20px auto",
          borderRadius: 12,
          boxShadow: "0 6px 16px rgba(0,0,0,0.1)",
        }}
      >
        <Title level={2}>Contact Us</Title>
        <Paragraph>
          Got questions? Fill out the form or reach us through the details below.
        </Paragraph>

        <Descriptions bordered column={1} size="small" style={{ marginBottom: 20 }}>
          <Descriptions.Item label={<MailOutlined />}>info@example.com</Descriptions.Item>
          <Descriptions.Item label={<PhoneOutlined />}>+62 822 5361 2900</Descriptions.Item>
        </Descriptions>

        <Form form={form} layout="vertical" onFinish={onFinish}>
          <Form.Item
            name="name"
            label="Full Name"
            rules={[{ required: true, message: "Please enter your name" }]}
          >
            <Input placeholder="Enter your full name" />
          </Form.Item>

          <Form.Item
            name="email"
            label="Email"
            rules={[
              { required: true, message: "Please enter your email" },
              { type: "email", message: "Please enter a valid email" },
            ]}
          >
            <Input placeholder="Enter your email address" />
          </Form.Item>

          <Form.Item
            name="message"
            label="Message"
            rules={[
              { required: true, message: "Please enter your message" },
              { min: 10, message: "Message must be at least 10 characters" },
            ]}
          >
            <Input.TextArea rows={4} placeholder="Type your message here..." />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" block>
              Send Message
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </>
  );
}
