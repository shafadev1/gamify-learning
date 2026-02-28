type BadgeItemProps = {
  title: string;
  description: string;
  earned?: boolean;
};

export default function BadgeItem({
  title,
  description,
  earned = false,
}: BadgeItemProps) {
  return (
    <div
      style={{
        backgroundColor: earned ? "#456882" : "#234C6A",
        borderRadius: 14,
        padding: 16,
        textAlign: "center",
        color: "#ffffff",
        opacity: earned ? 1 : 0.6,
        transition: "all 0.2s ease",
      }}
    >
      <div
        style={{
          width: 52,
          height: 52,
          borderRadius: "50%",
          backgroundColor: "#1B3C53",
          margin: "0 auto 12px auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 22,
        }}
      >
        🏅
      </div>

      <div
        style={{
          fontWeight: 600,
          fontSize: 15,
          marginBottom: 6,
        }}
      >
        {title}
      </div>

      <div
        style={{
          fontSize: 13,
          color: "#D2C1B6",
          lineHeight: 1.4,
        }}
      >
        {description}
      </div>
    </div>
  );
}