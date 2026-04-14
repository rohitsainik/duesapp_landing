"use client"

export default function Footer() {
  return (
    <footer
      style={{
        background: "linear-gradient(to bottom, #F5F9FF, #ffffff, #EBF3FD)",
        borderTop: "0.5px solid rgba(24,95,165,0.18)",
        marginTop: "80px",
        fontFamily: "'Noto Sans', sans-serif",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background grid */}
      <div
        style={{
          position: "absolute", inset: 0,
          backgroundImage:
            "linear-gradient(rgba(24,95,165,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(24,95,165,0.05) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          pointerEvents: "none", zIndex: 0,
        }}
      />
      {/* Orb left */}
      <div
        style={{
          position: "absolute",
          width: 260, height: 260, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(24,95,165,0.08) 0%, transparent 70%)",
          bottom: -80, left: -60,
          pointerEvents: "none", zIndex: 0,
        }}
      />
      {/* Orb right */}
      <div
        style={{
          position: "absolute",
          width: 200, height: 200, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(55,138,221,0.07) 0%, transparent 70%)",
          top: -40, right: -40,
          pointerEvents: "none", zIndex: 0,
        }}
      />

      <div
        style={{
          maxWidth: 1100, margin: "0 auto",
          padding: "48px 56px",
          position: "relative", zIndex: 5,
        }}
      >
        {/* Top Section */}
        <div
          style={{
            display: "flex", flexWrap: "wrap",
            alignItems: "center", justifyContent: "space-between",
            gap: 32,
            borderBottom: "0.5px solid rgba(24,95,165,0.15)",
            paddingBottom: 32,
          }}
        >
          {/* Brand */}
          <div>
            <h3
              style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: 45, fontWeight: 700,
                color: "#0C1A2E", letterSpacing: "-0.5px",
                margin: 0,
              }}
            >
              Loan<span style={{ color: "#185FA5" }}>Sathi</span>
            </h3>
            <p
              style={{
                marginTop: 8, fontSize: 13.5,
                color: "#6B7C93", maxWidth: 320,
                lineHeight: 1.7,
              }}
            >
              Empowering users and admins with secure, transparent, and efficient loan management.
            </p>
          </div>

          {/* Quick Links */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 24px" }}>
            {["Features", "How It Works", "Security", "Contact"].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase().replace(/ /g, "-")}`}
                style={{
                  fontSize: 13.5, color: "#185FA5",
                  textDecoration: "none", fontWeight: 500,
                  padding: "6px 14px",
                  background: "rgba(24,95,165,0.06)",
                  border: "0.5px solid rgba(24,95,165,0.15)",
                  borderRadius: 100,
                  transition: "background 0.2s, border-color 0.2s",
                }}
                onMouseEnter={(e) => {
                  (e.target as HTMLElement).style.background = "rgba(24,95,165,0.12)";
                  (e.target as HTMLElement).style.borderColor = "rgba(24,95,165,0.35)";
                }}
                onMouseLeave={(e) => {
                  (e.target as HTMLElement).style.background = "rgba(24,95,165,0.06)";
                  (e.target as HTMLElement).style.borderColor = "rgba(24,95,165,0.15)";
                }}
              >
                {link}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Section */}
        <div
          style={{
            marginTop: 28,
            display: "flex", flexWrap: "wrap",
            alignItems: "center", justifyContent: "space-between",
            gap: 16,
          }}
        >
          <p style={{ fontSize: 13, color: "#7A90A8", margin: 0 }}>
            © {new Date().getFullYear()}{" "}
            <span style={{ fontWeight: 600, color: "#185FA5" }}>LoanApp</span>. All rights reserved.
          </p>

          {/* Social Icons */}
          <div style={{ display: "flex", gap: 10 }}>
            {[
              {
                label: "Twitter",
                path: "M23 3a10.9 10.9 0 0 1-3.14 1.53A4.48 4.48 0 0 0 22.43.36a9.05 9.05 0 0 1-2.83 1.08A4.52 4.52 0 0 0 16.11 0c-2.61 0-4.72 2.18-4.72 4.87 0 .38.04.75.12 1.1A12.83 12.83 0 0 1 1.67.9a4.93 4.93 0 0 0-.64 2.45c0 1.68.82 3.18 2.06 4.06A4.38 4.38 0 0 1 .96 7v.05c0 2.35 1.6 4.3 3.73 4.74a4.56 4.56 0 0 1-2.12.08c.6 1.95 2.37 3.37 4.46 3.42A9.07 9.07 0 0 1 0 19.55 12.79 12.79 0 0 0 6.93 21c8.32 0 12.88-7.15 12.88-13.36 0-.2 0-.39-.01-.59A9.64 9.64 0 0 0 23 3z",
              },
              {
                label: "LinkedIn",
                path: "M20.45 20.45h-3.6v-5.4c0-1.29-.02-2.95-1.8-2.95-1.8 0-2.08 1.4-2.08 2.85v5.5H9.37V9h3.46v1.56h.05a3.79 3.79 0 0 1 3.42-1.88c3.65 0 4.32 2.4 4.32 5.52v6.25zM5.34 7.43a2.08 2.08 0 1 1 0-4.16 2.08 2.08 0 0 1 0 4.16zM7.16 20.45H3.52V9h3.64v11.45zM22.22 0H1.78C.8 0 0 .78 0 1.74v20.52C0 23.22.8 24 1.78 24h20.44A1.77 1.77 0 0 0 24 22.26V1.74C24 .78 23.22 0 22.22 0z",
              },
              {
                label: "GitHub",
                path: "M12 0C5.37 0 0 5.37 0 12a12 12 0 0 0 8.21 11.43c.6.11.82-.26.82-.58v-2.23c-3.34.73-4.04-1.61-4.04-1.61-.55-1.41-1.34-1.78-1.34-1.78-1.1-.78.08-.76.08-.76 1.22.09 1.87 1.29 1.87 1.29 1.09 1.89 2.86 1.34 3.56 1.02.11-.8.43-1.34.77-1.65-2.67-.31-5.47-1.39-5.47-6.18 0-1.37.47-2.49 1.24-3.37-.12-.31-.54-1.55.12-3.24 0 0 1.01-.33 3.3 1.25a11.1 11.1 0 0 1 6 0c2.29-1.58 3.3-1.25 3.3-1.25.66 1.69.24 2.93.12 3.24.77.88 1.24 2 1.24 3.37 0 4.8-2.8 5.86-5.48 6.17.44.39.82 1.16.82 2.34v3.47c0 .32.22.69.83.58A12 12 0 0 0 24 12c0-6.63-5.37-12-12-12z",
                fillRule: "evenodd",
              },
            ].map(({ label, path, fillRule }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                style={{
                  width: 36, height: 36, borderRadius: 10,
                  background: "rgba(24,95,165,0.08)",
                  border: "0.5px solid rgba(24,95,165,0.18)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "#185FA5",
                  transition: "background 0.2s, border-color 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(24,95,165,0.16)";
                  e.currentTarget.style.borderColor = "rgba(24,95,165,0.35)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(24,95,165,0.08)";
                  e.currentTarget.style.borderColor = "rgba(24,95,165,0.18)";
                }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  style={{ width: 15, height: 15 }}
                >
                  <path fillRule={fillRule as "evenodd" | "nonzero" | "inherit" | undefined} d={path} />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom divider line */}
      <div
        style={{
          height: "0.5px",
          background: "linear-gradient(90deg, transparent, rgba(24,95,165,0.15), transparent)",
        }}
      />
    </footer>
  );
}