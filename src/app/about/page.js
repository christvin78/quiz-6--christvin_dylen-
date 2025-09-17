"use client";

import { Breadcrumb, Card, Typography, Timeline, Progress } from "antd";
import Link from "next/link";

const { Title, Paragraph } = Typography;

export default function About() {
  return (
    <>
      <Breadcrumb style={{ margin: "16px 0" }}>
        <Breadcrumb.Item>
          <Link href="/">Home</Link>
        </Breadcrumb.Item>
        <Breadcrumb.Item>About</Breadcrumb.Item>
      </Breadcrumb>

      <Card
        style={{
          maxWidth: 900,
          margin: "20px auto",
          borderRadius: 12,
          boxShadow: "0 6px 16px rgba(0,0,0,0.1)",
        }}
      >
        <Title level={2}>About Us</Title>
        <Paragraph>
          This page shows the journey of our project. We use <b>Next.js</b> +
          <b> Ant Design</b> to make navigation easy and the design modern.
        </Paragraph>

        <Title level={4} style={{ marginTop: 20 }}>
          Our Journey
        </Title>
        <Timeline
          items={[
            { children: "Started learning Next.js" },
            { children: "Implemented Ant Design UI" },
            { children: "Added multi-page navigation" },
            { children: "Final Project Submission 🎉" },
          ]}
        />

        <Title level={4} style={{ marginTop: 20 }}>
          Skills Progress
        </Title>
        <Progress percent={90} status="active" strokeColor="#1890ff" />
        <Progress percent={65} status="active" strokeColor="#52c41a" />
      </Card>
    </>
  );
}
