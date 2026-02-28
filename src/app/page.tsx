"use client";

import Link from "next/link";

export default function HomePage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "linear-gradient(180deg, #1B3C53, #234C6A)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: 24,
        fontFamily: "sans-serif",
        color: "#ffffff",
      }}
    >
      <div
        style={{
          maxWidth: 720,
          width: "100%",
          backgroundColor: "#234C6A",
          borderRadius: 20,
          padding: 36,
          boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
        }}
      >
        <h1
          style={{
            fontSize: 32,
            fontWeight: 700,
            marginBottom: 12,
          }}
        >
          Gamification Learning Platform
        </h1>

        <p
          style={{
            color: "#D2C1B6",
            lineHeight: 1.6,
            marginBottom: 28,
          }}
        >
          Platform pembelajaran berbasis gamification untuk membantu mahasiswa
          menyelesaikan tugas, mendapatkan XP, dan meningkatkan level secara
          bertahap melalui aktivitas belajar yang terstruktur.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: 16,
          }}
        >
          <Link
            href="/dashboard"
            style={{
              textDecoration: "none",
            }}
          >
            <div
              style={{
                backgroundColor: "#456882",
                padding: 20,
                borderRadius: 14,
                height: "100%",
              }}
            >
              <div style={{ fontSize: 18, fontWeight: 600, marginBottom: 6 }}>
                Dashboard
              </div>
              <div style={{ fontSize: 14, color: "#D2C1B6" }}>
                Lihat level, XP, dan progres belajarmu.
              </div>
            </div>
          </Link>

          <Link
            href="/tasks"
            style={{
              textDecoration: "none",
            }}
          >
            <div
              style={{
                backgroundColor: "#456882",
                padding: 20,
                borderRadius: 14,
                height: "100%",
              }}
            >
              <div style={{ fontSize: 18, fontWeight: 600, marginBottom: 6 }}>
                Tasks
              </div>
              <div style={{ fontSize: 14, color: "#D2C1B6" }}>
                Selesaikan tugas untuk mendapatkan XP.
              </div>
            </div>
          </Link>

          <Link
            href="/profile"
            style={{
              textDecoration: "none",
            }}
          >
            <div
              style={{
                backgroundColor: "#456882",
                padding: 20,
                borderRadius: 14,
                height: "100%",
              }}
            >
              <div style={{ fontSize: 18, fontWeight: 600, marginBottom: 6 }}>
                Profile
              </div>
              <div style={{ fontSize: 14, color: "#D2C1B6" }}>
                Lihat data akun dan statistik kamu.
              </div>
            </div>
          </Link>
        </div>
      </div>
    </main>
  );
}