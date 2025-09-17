"use client";

import "antd/dist/reset.css";
import "./globals.css";
import { Layout, Menu } from "antd";
import Link from "next/link";
import {
  HomeOutlined,
  InfoCircleOutlined,
  PhoneOutlined,
  GithubOutlined,
  LinkedinOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { usePathname } from "next/navigation";

const { Header, Content, Footer } = Layout;

export default function RootLayout({ children }) {
  const pathname = usePathname();

  return (
    <html lang="en">
      <body>
        <Layout style={{ minHeight: "100vh" }}>
          {/* HEADER */}
          <Header
            style={{
              position: "sticky",
              top: 0,
              zIndex: 1000,
              boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
            }}
          >
            <Menu
              theme="dark"
              mode="horizontal"
              selectedKeys={[pathname]} // highlight menu aktif
            >
              <Menu.Item key="/" icon={<HomeOutlined />}>
                <Link href="/">Home</Link>
              </Menu.Item>
              <Menu.Item key="/about" icon={<InfoCircleOutlined />}>
                <Link href="/about">About</Link>
              </Menu.Item>
              <Menu.Item key="/contact" icon={<PhoneOutlined />}>
                <Link href="/contact">Contact</Link>
              </Menu.Item>
              <Menu.Item key="/profile" icon={<UserOutlined />}>
                <Link href="/profile">Profile</Link>
              </Menu.Item>
            </Menu>
          </Header>

          {/* CONTENT */}
          <Content
            style={{
              padding: "30px 50px",
              background: "linear-gradient(180deg, #f9f9f9, #e6f0ff)",
            }}
          >
            {children}
          </Content>

          {/* FOOTER */}
          <Footer style={{ textAlign: "center" }}>
            <a
              href="https://github.com/christvin78/assignment-16--christvin-dylen-"
              target="_blank"
            >
              <GithubOutlined style={{ margin: "0 8px" }} />
            </a>
            <a href="https://linkedin.com" target="_blank">
              <LinkedinOutlined />
            </a>
          </Footer>
        </Layout>
      </body>
    </html>
  );
}
