// src/app/dashboard/page.tsx

type Badge = {
  id: number;
  name: string;
};

type ProgressResponse = {
  user: {
    id: number;
    name: string;
    xp: number;
    level: number;
    streak: number;
  };
  stats: {
    totalCompletedTasks: number;
    totalBadges: number;
  };
  badges: Badge[];
};

async function getProgress(): Promise<ProgressResponse> {
  const res = await fetch(
    "http://localhost:3000/api/progress?userId=1",
    { cache: "no-store" }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch progress");
  }

  return res.json();
}

export default async function DashboardPage() {
  const data = await getProgress();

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
      <h1 style={{ fontSize: 28, marginBottom: 8 }}>Dashboard</h1>
      <p style={{ color: "#D2C1B6", marginBottom: 32 }}>
        Progress belajar kamu hari ini
      </p>

      {/* Summary */}
      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: 16,
          marginBottom: 32,
        }}
      >
        <Card title="XP" value={data.user.xp} />
        <Card title="Level" value={data.user.level} />
        <Card title="Streak" value={`${data.user.streak} hari`} />
        <Card
          title="Task Selesai"
          value={data.stats.totalCompletedTasks}
        />
      </section>

      {/* Badge */}
      <section>
        <h2 style={{ fontSize: 20, marginBottom: 12 }}>Badge</h2>

        {data.badges.length === 0 ? (
          <p style={{ color: "#D2C1B6" }}>
            Belum ada badge yang diperoleh.
          </p>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
              gap: 12,
            }}
          >
            {data.badges.map((badge) => (
              <div
                key={badge.id}
                style={{
                  backgroundColor: "#234C6A",
                  borderRadius: 10,
                  padding: 12,
                }}
              >
                <p
                  style={{
                    fontWeight: 600,
                    color: "#ffffff",
                  }}
                >
                  {badge.name}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

function Card(props: { title: string; value: string | number }) {
  return (
    <div
      style={{
        backgroundColor: "#234C6A",
        borderRadius: 12,
        padding: 16,
      }}
    >
      <p
        style={{
          color: "#D2C1B6",
          fontSize: 14,
          marginBottom: 6,
        }}
      >
        {props.title}
      </p>
      <p
        style={{
          fontSize: 22,
          fontWeight: 600,
          color: "#ffffff",
        }}
      >
        {props.value}
      </p>
    </div>
  );
}