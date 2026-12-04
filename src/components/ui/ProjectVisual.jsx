const SANS = "'Geist Variable', ui-sans-serif, sans-serif";
const MONO = "'Geist Mono Variable', ui-monospace, monospace";

function PcsPlate() {
  const nodes = [
    { x: 64, index: "01", title: "PLC", sub: "Modbus TCP", tag: "FIELD DEVICE" },
    { x: 344, index: "02", title: "GATEWAY", sub: "Encrypted VPN", tag: "SITE EDGE" },
    { x: 624, index: "03", title: "NODE", sub: "AWS services", tag: "CLOUD" },
    { x: 904, index: "04", title: "CLIENT", sub: "Flutter + web", tag: "OPERATOR" },
  ];

  return (
    <svg
      viewBox="0 0 1200 675"
      className="absolute inset-0 h-full w-full"
      role="img"
      aria-label="System schematic showing PLCs connecting through an encrypted gateway to an AWS node and Flutter clients."
    >
      <defs>
        <pattern id="pcs-grid" width="48" height="48" patternUnits="userSpaceOnUse">
          <path d="M48 0H0V48" fill="none" stroke="#FFFFFF" strokeOpacity="0.05" />
        </pattern>
      </defs>

      <rect width="1200" height="675" fill="#111111" />
      <rect width="1200" height="675" fill="url(#pcs-grid)" />

      <text
        x="64"
        y="58"
        fill="#8A8A85"
        fontFamily={MONO}
        fontSize="12"
        letterSpacing="1.6"
      >
        PCS / INDUSTRIAL TELEMETRY
      </text>
      <text
        x="1136"
        y="58"
        fill="#8A8A85"
        fontFamily={MONO}
        fontSize="12"
        letterSpacing="1.6"
        textAnchor="end"
      >
        SYSTEM SCHEMATIC — 01
      </text>
      <line x1="64" y1="86" x2="1136" y2="86" stroke="#2B2B2B" />

      {nodes.map((node, i) => (
        <g key={node.title}>
          <rect
            x={node.x}
            y="240"
            width="232"
            height="170"
            rx="8"
            fill="#161616"
            stroke="#333333"
          />
          <text
            x={node.x + 20}
            y="270"
            fill="#6E6E69"
            fontFamily={MONO}
            fontSize="11"
            letterSpacing="1.4"
          >
            {node.index}
          </text>
          <text
            x={node.x + 20}
            y="315"
            fill="#F5F5F0"
            fontFamily={SANS}
            fontSize="34"
            fontWeight="600"
            letterSpacing="-0.8"
          >
            {node.title}
          </text>
          <text
            x={node.x + 20}
            y="341"
            fill="#8A8A85"
            fontFamily={MONO}
            fontSize="13"
          >
            {node.sub}
          </text>
          <rect
            x={node.x + 20}
            y="365"
            width="118"
            height="24"
            rx="4"
            fill="#1E1E1E"
            stroke="#2B2B2B"
          />
          <text
            x={node.x + 32}
            y="381"
            fill="#A3A39D"
            fontFamily={MONO}
            fontSize="9.5"
            letterSpacing="1"
          >
            {node.tag}
          </text>

          {i < nodes.length - 1 ? (
            <g>
              <line
                x1={node.x + 232}
                y1="325"
                x2={node.x + 280}
                y2="325"
                stroke="#4A4A45"
              />
              <circle cx={node.x + 256} cy="325" r="3" fill="#C2410C" />
              <text
                x={node.x + 256}
                y="308"
                fill="#777771"
                fontFamily={MONO}
                fontSize="9"
                letterSpacing="1"
                textAnchor="middle"
              >
                {i === 0 ? "MODBUS" : i === 1 ? "VPN" : "WSS"}
              </text>
            </g>
          ) : null}
        </g>
      ))}

      <line x1="64" y1="510" x2="1136" y2="510" stroke="#2B2B2B" />

      <g fontFamily={MONO}>
        <text x="64" y="542" fill="#6E6E69" fontSize="10" letterSpacing="1.2">
          READ / WRITE
        </text>
        <text x="64" y="566" fill="#D8D8D2" fontSize="14">
          Holding + input registers
        </text>

        <text x="344" y="542" fill="#6E6E69" fontSize="10" letterSpacing="1.2">
          TRANSPORT
        </text>
        <text x="344" y="566" fill="#D8D8D2" fontSize="14">
          Encrypted tunnel
        </text>

        <text x="624" y="542" fill="#6E6E69" fontSize="10" letterSpacing="1.2">
          STREAM
        </text>
        <text x="624" y="566" fill="#D8D8D2" fontSize="14">
          WebSockets
        </text>

        <text x="904" y="542" fill="#6E6E69" fontSize="10" letterSpacing="1.2">
          INTERFACE
        </text>
        <text x="904" y="566" fill="#D8D8D2" fontSize="14">
          Flutter · Web
        </text>
      </g>

      <text x="64" y="626" fill="#6E6E69" fontFamily={MONO} fontSize="10" letterSpacing="1.2">
        MODBUS TCP · VPN · AWS · FLUTTER
      </text>
      <text
        x="1136"
        y="626"
        fill="#6E6E69"
        fontFamily={MONO}
        fontSize="10"
        letterSpacing="1.2"
        textAnchor="end"
      >
        2025 — PRESENT
      </text>
    </svg>
  );
}

function TellMePlate() {
  return (
    <svg
      viewBox="0 0 1200 675"
      className="absolute inset-0 h-full w-full"
      role="img"
      aria-label="Wireframe of the TellMe chat interface on a phone and in a browser."
    >
      <rect width="1200" height="675" fill="#F3F3F0" />

      <text x="64" y="58" fill="#6A6A66" fontFamily={MONO} fontSize="12" letterSpacing="1.6">
        TELLME / REAL-TIME MESSAGING
      </text>
      <text
        x="1136"
        y="58"
        fill="#6A6A66"
        fontFamily={MONO}
        fontSize="12"
        letterSpacing="1.6"
        textAnchor="end"
      >
        MOBILE + WEB
      </text>
      <line x1="64" y1="86" x2="1136" y2="86" stroke="#D9D9D4" />

      {/* Phone */}
      <rect x="96" y="128" width="272" height="456" rx="34" fill="#FFFFFF" stroke="#111111" strokeWidth="1.5" />
      <rect x="110" y="142" width="244" height="428" rx="24" fill="#FBFBFA" stroke="#E7E7E3" />
      <rect x="196" y="150" width="72" height="14" rx="7" fill="#111111" />

      <circle cx="138" cy="192" r="11" fill="#E7E7E3" />
      <rect x="158" y="184" width="74" height="6" rx="3" fill="#111111" />
      <rect x="158" y="196" width="46" height="5" rx="2.5" fill="#C9C9C3" />

      <rect x="126" y="226" width="150" height="38" rx="10" fill="#ECECE8" />
      <rect x="126" y="274" width="120" height="38" rx="10" fill="#ECECE8" />
      <rect x="210" y="322" width="128" height="38" rx="10" fill="#111111" />
      <rect x="238" y="370" width="100" height="38" rx="10" fill="#C2410C" />
      <rect x="126" y="418" width="168" height="38" rx="10" fill="#ECECE8" />

      <rect x="126" y="506" width="212" height="36" rx="18" fill="#FFFFFF" stroke="#E7E7E3" />
      <circle cx="322" cy="524" r="10" fill="#111111" />
      <polygon points="319,520 327,524 319,528" fill="#FBFBFA" />

      {/* Browser */}
      <rect x="470" y="204" width="634" height="344" rx="12" fill="#FFFFFF" stroke="#111111" strokeWidth="1.5" />
      <line x1="470" y1="242" x2="1104" y2="242" stroke="#E7E7E3" />
      <circle cx="492" cy="223" r="4" fill="#D9D9D4" />
      <circle cx="510" cy="223" r="4" fill="#D9D9D4" />
      <circle cx="528" cy="223" r="4" fill="#D9D9D4" />
      <rect x="560" y="214" width="210" height="18" rx="9" fill="#F3F3F0" />

      <line x1="618" y1="242" x2="618" y2="548" stroke="#E7E7E3" />
      <circle cx="642" cy="274" r="10" fill="#E7E7E3" />
      <rect x="660" y="268" width="90" height="6" rx="3" fill="#C9C9C3" />
      <circle cx="642" cy="322" r="10" fill="#E7E7E3" />
      <rect x="660" y="316" width="70" height="6" rx="3" fill="#C9C9C3" />
      <circle cx="642" cy="370" r="10" fill="#E7E7E3" />
      <rect x="660" y="364" width="82" height="6" rx="3" fill="#C9C9C3" />

      <rect x="650" y="280" width="250" height="44" rx="12" fill="#ECECE8" />
      <rect x="820" y="338" width="220" height="44" rx="12" fill="#111111" />
      <rect x="650" y="396" width="200" height="44" rx="12" fill="#ECECE8" />
      <rect x="890" y="454" width="150" height="40" rx="12" fill="#C2410C" />

      <rect x="650" y="506" width="390" height="28" rx="14" fill="#FFFFFF" stroke="#E7E7E3" />

      {/* Sync */}
      <line x1="368" y1="356" x2="470" y2="356" stroke="#B9B9B3" strokeDasharray="4 6" />
      <text x="419" y="344" fill="#6A6A66" fontFamily={MONO} fontSize="9" letterSpacing="1" textAnchor="middle">
        SYNC
      </text>

      <g fontFamily={MONO} fontSize="10" letterSpacing="1.2" fill="#6A6A66">
        <text x="232" y="616" textAnchor="middle">
          FLUTTER / FIREBASE
        </text>
        <text x="787" y="616" textAnchor="middle">
          REACT / SOCKET.IO
        </text>
        <text x="64" y="646">
          PRESENCE · PUSH · MEDIA
        </text>
        <text x="1136" y="646" textAnchor="end">
          2025
        </text>
      </g>
    </svg>
  );
}

function OphizPlate() {
  return (
    <svg
      viewBox="0 0 1200 675"
      className="absolute inset-0 h-full w-full"
      role="img"
      aria-label="Ophiz product illustration with a phone interface and release details."
    >
      <rect width="1200" height="675" fill="#111111" />

      <text x="64" y="58" fill="#8A8A85" fontFamily={MONO} fontSize="12" letterSpacing="1.6">
        OPHIZ / COMMERCIAL APP
      </text>
      <text
        x="1136"
        y="58"
        fill="#8A8A85"
        fontFamily={MONO}
        fontSize="12"
        letterSpacing="1.6"
        textAnchor="end"
      >
        TERRABIZ TECH — 2025
      </text>
      <line x1="64" y1="86" x2="1136" y2="86" stroke="#2B2B2B" />

      <text
        x="64"
        y="278"
        fill="#F5F5F0"
        fontFamily={SANS}
        fontSize="96"
        fontWeight="600"
        letterSpacing="-4"
      >
        Ophiz
      </text>
      <text x="64" y="318" fill="#8A8A85" fontFamily={MONO} fontSize="12" letterSpacing="1.6">
        PRODUCTION FLUTTER APP
      </text>

      <polygon points="64,384 100,404 64,424" fill="#C2410C" />
      <text x="120" y="410" fill="#F5F5F0" fontFamily={MONO} fontSize="12" letterSpacing="1.2">
        PUBLISHED ON GOOGLE PLAY
      </text>

      <g fontFamily={MONO} fontSize="11" letterSpacing="1">
        <line x1="64" y1="462" x2="620" y2="462" stroke="#2B2B2B" />
        <text x="64" y="492" fill="#6E6E69">
          ARCHITECTURE
        </text>
        <text x="260" y="492" fill="#D8D8D2">
          BLoC state management
        </text>
        <line x1="64" y1="512" x2="620" y2="512" stroke="#2B2B2B" />
        <text x="64" y="542" fill="#6E6E69">
          INTEGRATION
        </text>
        <text x="260" y="542" fill="#D8D8D2">
          REST + offline cache
        </text>
        <line x1="64" y1="562" x2="620" y2="562" stroke="#2B2B2B" />
        <text x="64" y="592" fill="#6E6E69">
          RELEASE
        </text>
        <text x="260" y="592" fill="#D8D8D2">
          Play Console tracks
        </text>
      </g>

      <line x1="700" y1="120" x2="700" y2="555" stroke="#222222" />

      {/* Phone */}
      <rect x="790" y="120" width="300" height="450" rx="38" fill="#171717" stroke="#3A3A3A" />
      <rect x="806" y="136" width="268" height="418" rx="28" fill="#121212" />
      <rect x="890" y="146" width="100" height="12" rx="6" fill="#222222" />

      <rect x="830" y="188" width="118" height="10" rx="5" fill="#3A3A3A" />
      <rect x="830" y="206" width="76" height="7" rx="3.5" fill="#262626" />

      <rect x="830" y="244" width="220" height="70" rx="10" fill="#1C1C1C" />
      <rect x="844" y="262" width="42" height="6" rx="3" fill="#C2410C" />
      <rect x="844" y="280" width="150" height="7" rx="3.5" fill="#333333" />

      <rect x="830" y="330" width="220" height="70" rx="10" fill="#1C1C1C" />
      <rect x="844" y="348" width="90" height="6" rx="3" fill="#3A3A3A" />
      <rect x="844" y="366" width="130" height="7" rx="3.5" fill="#262626" />

      <rect x="830" y="416" width="220" height="70" rx="10" fill="#1C1C1C" />
      <rect x="844" y="434" width="60" height="6" rx="3" fill="#3A3A3A" />
      <rect x="844" y="452" width="110" height="7" rx="3.5" fill="#262626" />

      <line x1="830" y1="512" x2="1050" y2="512" stroke="#262626" />
      <circle cx="860" cy="530" r="7" fill="#3A3A3A" />
      <circle cx="920" cy="530" r="7" fill="#3A3A3A" />
      <circle cx="980" cy="530" r="7" fill="#3A3A3A" />

      <g fontFamily={MONO} fontSize="10" letterSpacing="1.2" fill="#6E6E69">
        <text x="64" y="626">
          FLUTTER · DART · BLOC
        </text>
        <text x="1136" y="626" textAnchor="end">
          GOOGLE PLAY — 2025
        </text>
      </g>
    </svg>
  );
}

function KoshisPlate() {
  return (
    <svg
      viewBox="0 0 1200 675"
      className="absolute inset-0 h-full w-full"
      role="img"
      aria-label="KOSHIS event pass illustration."
    >
      <rect width="1200" height="675" fill="#F3F3F0" />

      <text x="64" y="58" fill="#6A6A66" fontFamily={MONO} fontSize="12" letterSpacing="1.6">
        KOSHIS ENGINE / CAMPUS EVENTS
      </text>
      <text
        x="1136"
        y="58"
        fill="#6A6A66"
        fontFamily={MONO}
        fontSize="12"
        letterSpacing="1.6"
        textAnchor="end"
      >
        PCTE — 2024
      </text>
      <line x1="64" y1="86" x2="1136" y2="86" stroke="#D9D9D4" />

      <rect x="96" y="150" width="1008" height="368" rx="18" fill="#111111" />

      <text x="140" y="220" fill="#8A8A85" fontFamily={MONO} fontSize="12" letterSpacing="1.6">
        CAMPUS EVENTS / 2024
      </text>
      <text
        x="140"
        y="330"
        fill="#FBFBFA"
        fontFamily={SANS}
        fontSize="96"
        fontWeight="600"
        letterSpacing="-4"
      >
        KOSHIS
      </text>
      <text x="140" y="378" fill="#8A8A85" fontFamily={MONO} fontSize="12" letterSpacing="1.4">
        REGISTRATION · SCHEDULES · PASSES
      </text>

      <rect x="140" y="414" width="120" height="30" rx="15" fill="#C2410C" />
      <text
        x="200"
        y="433"
        fill="#FFFFFF"
        fontFamily={MONO}
        fontSize="9.5"
        letterSpacing="1.2"
        textAnchor="middle"
      >
        DIGITAL PASS
      </text>

      <line x1="770" y1="176" x2="770" y2="492" stroke="#3A3A3A" strokeDasharray="4 7" />

      <text x="812" y="220" fill="#8A8A85" fontFamily={MONO} fontSize="12" letterSpacing="1.6">
        ADMIT ONE
      </text>
      <text
        x="812"
        y="330"
        fill="#FBFBFA"
        fontFamily={SANS}
        fontSize="88"
        fontWeight="600"
        letterSpacing="-3"
      >
        01
      </text>
      <text x="812" y="378" fill="#8A8A85" fontFamily={MONO} fontSize="11" letterSpacing="1.4">
        SCAN AT ENTRY
      </text>

      {[...Array(18)].map((_, i) => (
        <rect
          key={i}
          x={812 + i * 13}
          y="418"
          width={i % 3 === 0 ? 6 : 2}
          height="44"
          fill="#FBFBFA"
          opacity="0.85"
        />
      ))}

      <g fontFamily={MONO} fontSize="10" letterSpacing="1.2" fill="#6A6A66">
        <text x="64" y="626">
          FLUTTER · PROVIDER · REST
        </text>
        <text x="1136" y="626" textAnchor="end">
          PCTE GROUP OF INSTITUTES
        </text>
      </g>
    </svg>
  );
}

const plates = {
  pcs: PcsPlate,
  tellme: TellMePlate,
  ophiz: OphizPlate,
  koshis: KoshisPlate,
};

export default function ProjectVisual({ project, className = "", priority = false }) {
  const Plate = plates[project.visual];

  return (
    <div className={`relative overflow-hidden rounded-lg bg-tint ${className}`}>
      {project.cover ? (
        <img
          src={project.cover}
          alt={`${project.title} product screenshot`}
          className="h-full w-full object-cover"
          loading={priority ? "eager" : "lazy"}
        />
      ) : Plate ? (
        <Plate />
      ) : null}
    </div>
  );
}
