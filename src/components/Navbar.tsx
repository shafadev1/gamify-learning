"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const menu = [
    { name: "Home", path: "/" },
    { name: "Dashboard", path: "/dashboard" },
    { name: "Tasks", path: "/tasks" },
    { name: "Profile", path: "/profile" },
  ];

  return (
    <nav
      style={{
        backgroundColor: "#234C6A",
        padding: "14px 28px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        color: "#ffffff",
      }}
    >
      <div
        style={{
          fontWeight: 700,
          fontSize: 18,
          letterSpacing: 0.5,
        }}
      >
        GamifyLearn
      </div>

      <div
        style={{
          display: "flex",
          gap: 20,
        }}
      >
        {menu.map((item) => {
          const active = pathname === item.path;

          return (
            <Link
              key={item.path}
              href={item.path}
              style={{
                textDecoration: "none",
                color: active ? "#D2C1B6" : "#ffffff",
                fontWeight: active ? 700 : 500,
                borderBottom: active
                  ? "2px solid #D2C1B6"
                  : "2px solid transparent",
                paddingBottom: 2,
              }}
            >
              {item.name}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}