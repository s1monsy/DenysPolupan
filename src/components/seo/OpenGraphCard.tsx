import { Monogram } from "@/components/ui/icons/Monogram";

interface OpenGraphCardProps {
  name: string;
  role: string;
  host: string;
}

export function OpenGraphCard({ name, role, host }: OpenGraphCardProps) {
  const [firstName, ...rest] = name.split(" ");
  const lastName = rest.join(" ");

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "76px",
        backgroundColor: "#2d43cf",
        backgroundImage: "linear-gradient(125deg, #242fa9 0%, #4056d9 65%, #2d43cf 100%)",
        color: "#f8faff",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 96, lineHeight: 1.02, fontWeight: 700, letterSpacing: -3 }}>
          <span>{firstName}</span>
          <span>{lastName}</span>
        </div>
        <span style={{ marginTop: 26, color: "#d9ee7e", fontSize: 34, fontWeight: 700 }}>{role}</span>
        <span style={{ marginTop: 28, color: "#e1e8ff", fontSize: 24 }}>{host}</span>
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          width: 350,
          height: 420,
          borderRadius: "175px 175px 36px 36px",
          backgroundColor: "#192751",
        }}
      >
        <Monogram width={234} height={133} fill="#d9ee7e" />
      </div>
    </div>
  );
}
