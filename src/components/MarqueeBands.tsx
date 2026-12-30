const PRIMARY_BAND = [
  'THREAT DETECTION',
  'SOC OPERATIONS',
  'NETWORK SECURITY',
  'DIGITAL FORENSICS',
  'MITRE ATT&CK',
  'INCIDENT RESPONSE',
];

const SECONDARY_BAND = [
  'Python',
  'C++',
  'Kali Linux',
  'Sysmon',
  'Auditd',
  'GitHub',
  'IBM SkillsBuild',
  'Microsoft 365',
  'Cisco',
  'Google Cloud',
  'Azure',
];

export default function MarqueeBands() {
  const rowA = [...PRIMARY_BAND, ...PRIMARY_BAND, ...PRIMARY_BAND];
  const rowB = [...SECONDARY_BAND, ...SECONDARY_BAND, ...SECONDARY_BAND];

  return (
    <div className="marquee-wrapper relative overflow-hidden py-10">
      {/* Angled crimson primary band */}
      <div className="w-[106%] -ml-[3%] -rotate-[1.8deg] bg-[#ff2e4d] py-3 text-white shadow-[0_12px_36px_rgba(255,46,77,0.35)]">
        <div className="animate-marquee flex w-max items-center whitespace-nowrap">
          {rowA.map((item, idx) => (
            <span
              key={idx}
              className="mx-5 inline-flex items-center gap-5 font-display text-sm font-extrabold tracking-[0.14em] uppercase"
            >
              <span>{item}</span>
              <span aria-hidden="true" className="text-white/70">
                ◆
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* Angled dark obsidian secondary band */}
      <div className="mt-2 w-[106%] -ml-[3%] rotate-[1.1deg] border-y border-[#3a1920] bg-[#120709] py-3 text-[#ff6b7f]">
        <div className="animate-marquee-reverse flex w-max items-center whitespace-nowrap">
          {rowB.map((item, idx) => (
            <span
              key={idx}
              className="mx-5 inline-flex items-center gap-5 font-mono text-xs font-semibold tracking-[0.12em]"
            >
              <span>{item}</span>
              <span aria-hidden="true" className="text-[#ff2e4d]/60">
                ◆
              </span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
