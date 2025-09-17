"use client";

import {
  Card,
  Avatar,
  Typography,
  Tag,
  Divider,
  Breadcrumb,
  Progress,
  Space,
  Button,
  Timeline,
  Switch,
} from "antd";
import {
  GithubOutlined,
  LinkedinOutlined,
  InstagramOutlined,
  DownloadOutlined,
  BulbOutlined,
} from "@ant-design/icons";
import Link from "next/link";
import { useEffect, useState } from "react";

const { Title, Paragraph } = Typography;

export default function ProfilePage() {
 
  const [loaded, setLoaded] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    setTimeout(() => setLoaded(true), 200);
  }, []);

  return (
    <div
      style={{
        transition: "all 0.5s ease",
        background: darkMode ? "#141414" : "#f0f2f5",
        minHeight: "100vh",
        padding: "20px",
        color: darkMode ? "#fff" : "#000",
      }}
    >
      {/* Breadcrumb */}
      <Breadcrumb
        style={{ marginBottom: "20px" }}
        items={[
          { title: <Link href="/">Home</Link> },
          { title: "Profile" },
        ]}
      />

    
      <div style={{ textAlign: "right", marginBottom: 10 }}>
        <BulbOutlined style={{ marginRight: 8 }} />
        <Switch checked={darkMode} onChange={setDarkMode} /> Dark Mode
      </div>

   
      <Card
        hoverable
        style={{
          maxWidth: 800,
          margin: "0 auto",
          borderRadius: "16px",
          boxShadow: "0 6px 16px rgba(0,0,0,0.15)",
          opacity: loaded ? 1 : 0,
          transform: loaded ? "translateY(0px)" : "translateY(20px)",
          transition: "all 0.6s ease",
          background: darkMode ? "#1f1f1f" : "#fff",
          color: darkMode ? "#fff" : "#000",
        }}
        cover={
          <img
            alt="cover"
            src="/cover.jpg"
            style={{
              borderTopLeftRadius: "16px",
              borderTopRightRadius: "16px",
              height: 180,
              objectFit: "cover",
            }}
          />
        }
      >
        <div style={{ textAlign: "center", marginTop: -50 }}>
          <Avatar
            src="/foto.jpg"
            size={100}
            style={{
              marginBottom: 20,
              border: "4px solid white",
              boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
            }}
          />
          <Title style={{ color: darkMode ? "#fff" : "#000" }} level={3}>
            Christvin Dylen
          </Title>
          <Tag color="blue">Frontend Developer</Tag>
          <Divider />

          <Paragraph
            style={{
              color: darkMode ? "#d9d9d9" : "#000",
              fontSize: "16px",
            }}
          >
            Passionate about <b>React, Next.js, and UI/UX design</b>. Loves
            building interactive web applications with elegant design and smooth
            user experience.
          </Paragraph>

        
          <Divider>Skills</Divider>
          <Space direction="vertical" style={{ width: "100%" }}>
            <div>
              React
              <Progress percent={85} strokeColor="#1677ff" />
            </div>
            <div>
              Next.js
              <Progress percent={80} strokeColor="#722ed1" />
            </div>
            <div>
              UI/UX Design
              <Progress percent={75} strokeColor="#fa8c16" />
            </div>
          </Space>

          <Divider>Experience</Divider>
          <Timeline
            items={[
              {
                color: "green",
                children: "2023 - Present: Frontend Developer at XYZ",
              },
              {
                color: "blue",
                children: "2021 - 2023: Junior Developer at ABC",
              },
              {
                color: "red",
                children: "2019 - 2021: Computer Science Student",
              },
            ]}
          />

          {/* Hobbies */}
          <Divider>Hobbies</Divider>
          <Space wrap>
            <Tag color="purple">Coding</Tag>
            <Tag color="magenta">Gaming</Tag>
            <Tag color="orange">Music</Tag>
            <Tag color="cyan">Sport</Tag>
          </Space>

          {/* Social Media */}
          <Divider>Find me on</Divider>
          <Space size="large">
            <a href="https://github.com/christvin78" target="_blank">
              <GithubOutlined style={{ fontSize: 28 }} />
            </a>
            <a href="https://linkedin.com" target="_blank">
              <LinkedinOutlined style={{ fontSize: 28, color: "#0a66c2" }} />
            </a>
            <a href="https://instagram.com" target="_blank">
              <InstagramOutlined style={{ fontSize: 28, color: "#e1306c" }} />
            </a>
          </Space>

          {/* Download CV Button */}
          <Divider />
          <Button
            type="primary"
            icon={<DownloadOutlined />}
            size="large"
            href="/cv.pdf"
            download
          >
            Download CV
          </Button>
        </div>
      </Card>
    </div>
  );
}
