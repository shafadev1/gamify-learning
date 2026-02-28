type TaskCardProps = {
  id: number;
  title: string;
  xp: number;
  completed: boolean;
  onComplete?: (id: number) => void;
};

export default function TaskCard({
  id,
  title,
  xp,
  completed,
  onComplete,
}: TaskCardProps) {
  return (
    <div
      style={{
        backgroundColor: "#234C6A",
        borderRadius: 14,
        padding: 18,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        opacity: completed ? 0.6 : 1,
      }}
    >
      <div>
        <div
          style={{
            fontWeight: 600,
            fontSize: 16,
            marginBottom: 6,
            color: "#ffffff",
          }}
        >
          {title}
        </div>
        <div
          style={{
            fontSize: 13,
            color: "#D2C1B6",
          }}
        >
          Reward: {xp} XP
        </div>
      </div>

      {completed ? (
        <span
          style={{
            fontSize: 13,
            color: "#D2C1B6",
            fontWeight: 600,
          }}
        >
          Selesai
        </span>
      ) : (
        <button
          onClick={() => onComplete?.(id)}
          style={{
            backgroundColor: "#456882",
            border: "none",
            color: "#ffffff",
            padding: "8px 14px",
            borderRadius: 8,
            cursor: "pointer",
            fontSize: 13,
            fontWeight: 600,
          }}
        >
          Selesaikan
        </button>
      )}
    </div>
  );
}