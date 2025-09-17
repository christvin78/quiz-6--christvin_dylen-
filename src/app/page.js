"use client";

import { Card, Typography } from "antd";

const { Title, Paragraph } = Typography;

export default function Home() {
  return (
    <Card
      style={{
        maxWidth: 800,
        margin: "40px auto",
        borderRadius: 12,
        boxShadow: "0 6px 16px rgba(0,0,0,0.1)",
      }}
    >
      <Title level={2}>Welcome to My Website</Title>
      <Paragraph>
        This is the <b>Home Page</b>. Use the navigation menu above to visit the
        About or Contact pages. We are using <b>Next.js + Ant Design</b> with
        breadcrumbs for clear navigation.
      </Paragraph>
    </Card>
  );
}
