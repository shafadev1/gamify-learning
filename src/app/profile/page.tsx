// src/app/profile/page.tsx

type ProfileResponse = {
  user: {
    id: number;
    name: string;
    xp: number;
    level: number;
    streak: number;
  };
};

async function getProfile(): Promise<ProfileResponse> {
  const res = await fetch(
    "http://localhost:3000/api/progress?userId=1",
    { cache: "no-store" }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch profile");
  }

  const data = await res.json();

  return {
    user: data.user,
  };
}

export default async function ProfilePage() {
  const { user } = await getProfile();

  return (
    <main
      style={{
        minHeight: "100vh",
        backgroundColor: "#1B3C53",
        padding: "32px",
        color: "#ffffff",
        fontFamily: "sans-serif",
      }}
    >
      <h1 style={{ fontSize: 28, marginBottom: 8 }}>Profil</h1>
      <p style={{ color: "#D2C1B6", marginBottom: 32 }}>
        Informasi akun dan progres belajar
      </p>

      <section
        style={{
          maxWidth: 520,
          backgroundColor: "#234C6A",
          borderRadius: 14,
          padding: 24,
        }}
      >
        <Row label="Nama" value={user.name} />
        <Row label="Level" value={user.level} />
        <Row label="Total XP" value={user.xp} />
        <Row label="Streak" value={`${user.streak} hari`} />
      </section>
    </main>
  );
}

function Row(props: { label: string; value: string | number }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "10px 0",
        borderBottom: "1px solid #456882",
      }}
    >
      <span style={{ color: "#D2C1B6" }}>{props.label}</span>
      <span style={{ fontWeight: 600 }}>{props.value}</span>
    </div>
  );
}