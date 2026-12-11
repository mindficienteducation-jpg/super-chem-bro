export const ChemDiagramBox = ({ diagramId }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
    setZoomed(false);
  }, [diagramId]);

  if (!diagramId) return null;

  const [primaryId, fallbackSvgId] = String(diagramId).split('|');
  const isExternalImg =
    primaryId.startsWith('/') ||
    primaryId.startsWith('data:image') ||
    /\.(png|jpe?g|webp|gif)$/i.test(primaryId);

  if (isExternalImg && !imgFailed) {
    return (
      <>
        <div
          onClick={() => setZoomed(true)}
          className="bg-white border-2 border-slate-950 rounded-xl p-2.5 my-2 shadow-inner flex flex-col items-center cursor-zoom-in group"
        >
          <img
            src={primaryId}
            alt="Question Diagram"
            onError={() => setImgFailed(true)}
            className="max-h-56 sm:max-h-64 w-auto object-contain rounded select-none"
          />
          <span className="mt-1 text-[10px] font-black text-slate-500 group-hover:text-indigo-700">
            🔍 點擊放大圖表 / Tap to zoom
          </span>
        </div>
        {zoomed && (
          <div
            onClick={() => setZoomed(false)}
            className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-xs flex items-center justify-center p-4 cursor-zoom-out"
          >
            <div className="relative bg-white border-4 border-amber-400 rounded-2xl p-3 max-w-3xl max-h-[88vh] overflow-auto shadow-2xl">
              <button
                onClick={() => setZoomed(false)}
                className="absolute top-2 right-2 p-1.5 bg-rose-600 text-white rounded-lg border-2 border-slate-950 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <img src={primaryId} alt="Zoomed" className="max-h-[78vh] w-auto mx-auto object-contain" />
            </div>
          </div>
        )}
      </>
    );
  }

  const activeSvgId = isExternalImg ? fallbackSvgId : primaryId;
  if (!activeSvgId) return null;

  const renderSvg = () => {
    switch (activeSvgId) {
      // ---------------- WORLD 1 PAST-PAPER DIAGRAMS ----------------
      case 'diag_air_column':
        return (
          <svg viewBox="0 0 330 130" className="w-full max-w-sm mx-auto">
            <rect x="115" y="12" width="72" height="106" rx="8" fill="#e0f2fe" stroke="#0f172a" strokeWidth="2.5" />
            <line x1="115" y1="46" x2="187" y2="46" stroke="#0284c7" strokeDasharray="4 3" strokeWidth="1.5" />
            <line x1="115" y1="82" x2="187" y2="82" stroke="#0284c7" strokeDasharray="4 3" strokeWidth="1.5" />
            <path d="M35 98 L115 98" stroke="#0f172a" strokeWidth="2.5" />
            <text x="10" y="90" fontSize="9.5" fontWeight="bold" fill="#0f172a">Liquefied air (−200°C)</text>
            <text x="10" y="108" fontSize="8.5" fill="#475569">(H₂O &amp; CO₂ removed first)</text>
            <path d="M187 28 L232 28" stroke="#0f172a" strokeWidth="2.5" />
            <text x="236" y="32" fontSize="9.5" fontWeight="bold" fill="#0369a1">Top: N₂ (−196°C)</text>
            <path d="M187 64 L232 64" stroke="#0f172a" strokeWidth="2" />
            <text x="236" y="68" fontSize="9.5" fontWeight="bold" fill="#334155">Mid: Ar (−186°C)</text>
            <path d="M187 102 L232 102" stroke="#0f172a" strokeWidth="2.5" />
            <text x="236" y="106" fontSize="9.5" fontWeight="bold" fill="#b91c1c">Bottom: O₂ (−183°C)</text>
          </svg>
        );
      case 'diag_w1_simple_distil':
        return (
          <svg viewBox="0 0 350 140" className="w-full max-w-md mx-auto">
            {/* Distillation Flask + Thermometer at side-arm + Granules S */}
            <circle cx="72" cy="88" r="26" fill="#e0f2fe" stroke="#0f172a" strokeWidth="2.2" />
            <path d="M47 94 Q72 99 97 94 A25 25 0 0 1 47 94 Z" fill="#38bdf8" opacity="0.55" />
            <circle cx="66" cy="108" r="2.2" fill="#1e293b" />
            <circle cx="74" cy="110" r="2.2" fill="#1e293b" />
            <circle cx="80" cy="107" r="2.2" fill="#1e293b" />
            <text x="14" y="114" fontSize="8.5" fontWeight="bold" fill="#334155">Granules S</text>
            <rect x="64" y="32" width="16" height="32" fill="#f8fafc" stroke="#0f172a" strokeWidth="2" />
            <line x1="72" y1="16" x2="72" y2="54" stroke="#dc2626" strokeWidth="2.5" />
            <circle cx="72" cy="54" r="3.5" fill="#dc2626" />
            <text x="84" y="26" fontSize="8.5" fontWeight="bold" fill="#b91c1c">Thermometer bulb</text>
            <text x="24" y="133" fontSize="9.5" fontWeight="bold" fill="#dc2626">🔥 Heat (Sea water)</text>
            {/* Side-arm & Slanted Liebig Condenser */}
            <line x1="80" y1="52" x2="255" y2="96" stroke="#0f172a" strokeWidth="3" />
            <polygon points="122,55 222,80 216,97 116,72" fill="#bae6fd" opacity="0.7" stroke="#0284c7" strokeWidth="2" />
            <line x1="128" y1="75" x2="122" y2="95" stroke="#0284c7" strokeWidth="2.2" />
            <text x="100" y="106" fontSize="8.5" fontWeight="bold" fill="#0369a1">↑ Water IN (Lower)</text>
            <line x1="208" y1="76" x2="214" y2="56" stroke="#0284c7" strokeWidth="2.2" />
            <text x="186" y="51" fontSize="8.5" fontWeight="bold" fill="#0369a1">Water OUT (Upper) ↑</text>
            {/* Open Receiver Conical Flask in Ice Bath */}
            <polygon points="255,95 240,126 276,126" fill="#f0f9ff" stroke="#0f172a" strokeWidth="2" />
            <text x="268" y="92" fontSize="8.5" fontWeight="bold" fill="#15803d">Open to air ✓</text>
            <text x="235" y="137" fontSize="8.5" fontWeight="bold" fill="#0f172a">Pure distillate</text>
          </svg>
        );
      case 'diag_w1_hazard_labels':
        return (
          <svg viewBox="0 0 340 105" className="w-full max-w-md mx-auto">
            {[
              { x: 45, lbl: 'Explosive', icon: '💥' },
              { x: 122, lbl: 'Flammable', icon: '🔥' },
              { x: 199, lbl: 'Oxidising', icon: '⭕🔥' },
              { x: 276, lbl: 'Corrosive', icon: '🧪✋' }
            ].map((h) => (
              <g key={h.lbl}>
                <polygon
                  points={`${h.x},12 ${h.x + 28},40 ${h.x},68 ${h.x - 28},40`}
                  fill="#fff7ed"
                  stroke="#dc2626"
                  strokeWidth="3.2"
                />
                <text x={h.x} y="45" textAnchor="middle" fontSize="13" fontWeight="bold">{h.icon}</text>
                <text x={h.x} y="88" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#0f172a">{h.lbl}</text>
              </g>
            ))}
          </svg>
        );
      case 'diag_w1_particulate_mix':
        return (
          <svg viewBox="0 0 340 105" className="w-full max-w-md mx-auto">
            {/* Box 1: N2 + O2 (2 elements) */}
            <rect x="12" y="14" width="96" height="64" rx="6" fill="#f8fafc" stroke="#0f172a" strokeWidth="2" />
            <circle cx="34" cy="36" r="5" fill="#2563eb" /><circle cx="43" cy="36" r="5" fill="#2563eb" />
            <circle cx="72" cy="56" r="5" fill="#ef4444" /><circle cx="81" cy="56" r="5" fill="#ef4444" />
            <text x="60" y="93" textAnchor="middle" fontSize="8.5" fontWeight="bold">2 Elements (N₂+O₂)</text>
            {/* Box 2: Pure Compound N2O4 */}
            <rect x="122" y="14" width="96" height="64" rx="6" fill="#f8fafc" stroke="#0f172a" strokeWidth="2" />
            <circle cx="165" cy="45" r="5" fill="#2563eb" /><circle cx="175" cy="45" r="5" fill="#2563eb" />
            <circle cx="158" cy="37" r="4" fill="#ef4444" /><circle cx="158" cy="53" r="4" fill="#ef4444" />
            <circle cx="182" cy="37" r="4" fill="#ef4444" /><circle cx="182" cy="53" r="4" fill="#ef4444" />
            <text x="170" y="93" textAnchor="middle" fontSize="8.5" fontWeight="bold">1 Compound</text>
            {/* Box 3: Mixture of 2 Compounds NO + NO2 */}
            <rect x="232" y="14" width="96" height="64" rx="6" fill="#fefce8" stroke="#0f172a" strokeWidth="2" />
            <circle cx="255" cy="35" r="5" fill="#2563eb" /><circle cx="264" cy="35" r="5" fill="#ef4444" />
            <circle cx="295" cy="56" r="5" fill="#2563eb" />
            <circle cx="286" cy="61" r="4.5" fill="#ef4444" /><circle cx="304" cy="61" r="4.5" fill="#ef4444" />
            <text x="280" y="93" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#b45309">2 Compounds (NO+NO₂)</text>
          </svg>
        );
      case 'diag_w1_slanted_tube':
        return (
          <svg viewBox="0 0 330 125" className="w-full max-w-sm mx-auto">
            {/* Downward-slanted boiling tube */}
            <g transform="rotate(14 105 48)">
              <rect x="45" y="36" width="115" height="22" rx="6" fill="#f8fafc" stroke="#0f172a" strokeWidth="2.2" />
              <rect x="50" y="42" width="34" height="12" rx="3" fill="#3b82f6" />
            </g>
            <text x="28" y="25" fontSize="9" fontWeight="bold" fill="#1d4ed8">Hydrated CuSO₄·5H₂O (slanted down!)</text>
            <text x="48" y="88" fontSize="9.5" fontWeight="bold" fill="#dc2626">🔥 Strong Heat</text>
            <path d="M158 62 L215 62 L215 95" fill="none" stroke="#0f172a" strokeWidth="2.5" />
            <rect x="188" y="75" width="54" height="40" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
            <rect x="205" y="56" width="20" height="50" rx="5" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
            <text x="247" y="95" fontSize="8.5" fontWeight="bold" fill="#0369a1">Ice-water bath</text>
            <text x="247" y="108" fontSize="8.5" fontWeight="bold" fill="#334155">(Liquid Y)</text>
          </svg>
        );
      case 'diag_w1_limestone_curve':
        return (
          <svg viewBox="0 0 310 125" className="w-full max-w-xs mx-auto">
            <line x1="45" y1="104" x2="280" y2="104" stroke="#0f172a" strokeWidth="2" />
            <line x1="45" y1="104" x2="45" y2="15" stroke="#0f172a" strokeWidth="2" />
            <path d="M45 28 Q115 32 155 72 L270 72" fill="none" stroke="#2563eb" strokeWidth="2.5" />
            <text x="175" y="85" fontSize="9" fontWeight="bold" fill="#1d4ed8">Curve P: Pure CaCO₃ (5.6 g)</text>
            <path d="M45 28 Q110 30 148 54 L270 54" fill="none" stroke="#dc2626" strokeDasharray="5 3" strokeWidth="2.5" />
            <text x="155" y="48" fontSize="9" fontWeight="bold" fill="#dc2626">Curve Q: Impure (&gt; 5.6 g)</text>
            <text x="12" y="31" fontSize="8.5" fontWeight="bold">10.0g</text>
            <text x="18" y="106" fontSize="8.5" fontWeight="bold">0g</text>
            <text x="135" y="119" fontSize="9" fontWeight="bold">Heating Time</text>
          </svg>
        );

      // ---------------- WORLD 2 PAST-PAPER DIAGRAMS ----------------
      case 'diag_w2_isotope_bar':
        return (
          <svg viewBox="0 0 300 130" className="w-full max-w-xs mx-auto">
            <line x1="52" y1="102" x2="265" y2="102" stroke="#0f172a" strokeWidth="2" />
            <line x1="52" y1="102" x2="52" y2="16" stroke="#0f172a" strokeWidth="2" />
            <line x1="48" y1="32" x2="260" y2="32" stroke="#cbd5e1" strokeDasharray="3 3" />
            <line x1="48" y1="72" x2="260" y2="72" stroke="#cbd5e1" strokeDasharray="3 3" />
            <text x="20" y="36" fontSize="9.5" fontWeight="bold">70%</text>
            <text x="20" y="76" fontSize="9.5" fontWeight="bold">30%</text>
            <rect x="95" y="32" width="36" height="70" fill="#3b82f6" stroke="#0f172a" strokeWidth="2" />
            <text x="99" y="116" fontSize="10" fontWeight="bold">⁸⁵Rb</text>
            <rect x="185" y="72" width="36" height="30" fill="#f59e0b" stroke="#0f172a" strokeWidth="2" />
            <text x="189" y="116" fontSize="10" fontWeight="bold">⁸⁷Rb</text>
            <text x="115" y="14" fontSize="9.5" fontWeight="bold" fill="#334155">Relative Abundance (%)</text>
          </svg>
        );
      case 'diag_w2_ionic_ed':
        return (
          <svg viewBox="0 0 350 135" className="w-full max-w-md mx-auto">
            {/* W: Wrong covalent circles */}
            <rect x="8" y="8" width="162" height="54" rx="6" fill="#fff1f2" stroke="#0f172a" strokeWidth="1.6" />
            <text x="15" y="23" fontSize="10" fontWeight="bold" fill="#be123c">W:</text>
            <circle cx="62" cy="36" r="13" fill="none" stroke="#0f172a" strokeWidth="1.5" />
            <circle cx="84" cy="36" r="15" fill="none" stroke="#0f172a" strokeWidth="1.5" />
            <circle cx="106" cy="36" r="13" fill="none" stroke="#0f172a" strokeWidth="1.5" />
            <text x="53" y="40" fontSize="9" fontWeight="bold">Na</text>
            <text x="81" y="40" fontSize="9" fontWeight="bold">S</text>
            <text x="101" y="40" fontSize="9" fontWeight="bold">Na</text>
            {/* X: Wrong 1:1 [Na]+ [S]- */}
            <rect x="180" y="8" width="162" height="54" rx="6" fill="#fff7ed" stroke="#0f172a" strokeWidth="1.6" />
            <text x="187" y="23" fontSize="10" fontWeight="bold" fill="#c2410c">X:</text>
            <text x="215" y="42" fontSize="12" fontWeight="bold">[ Na ]⁺   [ :S̈: ]⁻</text>
            {/* Y: Correct 2 [Na]+ [S with 8 e-]2- */}
            <rect x="8" y="72" width="162" height="54" rx="6" fill="#ecfdf5" stroke="#0f172a" strokeWidth="1.8" />
            <text x="15" y="87" fontSize="10" fontWeight="bold" fill="#15803d">Y:</text>
            <text x="34" y="105" fontSize="12" fontWeight="bold">2 [ Na ]⁺</text>
            <text x="95" y="105" fontSize="12" fontWeight="bold">[ :S̈: ]²⁻</text>
            <text x="98" y="120" fontSize="8" fill="#166534">(8 outer e⁻)</text>
            {/* Z: Inverted charges */}
            <rect x="180" y="72" width="162" height="54" rx="6" fill="#f8fafc" stroke="#0f172a" strokeWidth="1.6" />
            <text x="187" y="87" fontSize="10" fontWeight="bold" fill="#334155">Z:</text>
            <text x="206" y="105" fontSize="11.5" fontWeight="bold">[ :Nä: ]²⁺  2 [ S ]⁻</text>
          </svg>
        );
      case 'diag_w2_covalent_ed':
        return (
          <svg viewBox="0 0 350 135" className="w-full max-w-md mx-auto">
            {/* W: Single bonds only */}
            <rect x="8" y="8" width="162" height="54" rx="6" fill="#f8fafc" stroke="#0f172a" strokeWidth="1.6" />
            <text x="14" y="23" fontSize="10" fontWeight="bold">W:</text>
            <text x="40" y="42" fontSize="12" fontWeight="bold">:S̈ : C : S̈:</text>
            <text x="45" y="56" fontSize="8" fill="#64748b">(Single bonds only)</text>
            {/* X: Correct S=C=S with 2 lone pairs on each S */}
            <rect x="180" y="8" width="162" height="54" rx="6" fill="#f0fdf4" stroke="#0f172a" strokeWidth="1.8" />
            <text x="186" y="23" fontSize="10" fontWeight="bold" fill="#15803d">X:</text>
            <text x="208" y="42" fontSize="12" fontWeight="bold">:S̈ :: C :: S̈:</text>
            <text x="204" y="56" fontSize="8" fill="#15803d">(2 pairs shared + 2 LP/S)</text>
            {/* Y: Double bonds but missing lone pairs on S */}
            <rect x="8" y="72" width="162" height="54" rx="6" fill="#fff7ed" stroke="#0f172a" strokeWidth="1.6" />
            <text x="14" y="87" fontSize="10" fontWeight="bold">Y:</text>
            <text x="46" y="104" fontSize="12" fontWeight="bold">S :: C :: S</text>
            <text x="38" y="118" fontSize="8" fill="#9a3412">(No lone pairs on S)</text>
            {/* Z: Ionic brackets */}
            <rect x="180" y="72" width="162" height="54" rx="6" fill="#fff1f2" stroke="#0f172a" strokeWidth="1.6" />
            <text x="186" y="87" fontSize="10" fontWeight="bold">Z:</text>
            <text x="206" y="105" fontSize="11.5" fontWeight="bold">[ C ]⁴⁺  2 [ :S̈: ]²⁻</text>
          </svg>
        );
      case 'diag_w2_migration_dual':
        return (
          <svg viewBox="0 0 330 112" className="w-full max-w-sm mx-auto">
            <rect x="35" y="36" width="260" height="44" rx="4" fill="#f8fafc" stroke="#0f172a" strokeWidth="2" />
            <rect x="35" y="36" width="24" height="44" fill="#334155" />
            <rect x="271" y="36" width="24" height="44" fill="#dc2626" />
            <text x="32" y="27" fontSize="10.5" fontWeight="bold" fill="#0f172a">Electrode P (−)</text>
            <text x="232" y="27" fontSize="10.5" fontWeight="bold" fill="#dc2626">Electrode Q (+)</text>
            <circle cx="95" cy="58" r="8" fill="#f97316" stroke="#0f172a" strokeWidth="1.5" />
            <text x="68" y="76" fontSize="8.5" fontWeight="bold" fill="#c2410c">Na₂Cr₂O₇(s)</text>
            <circle cx="225" cy="58" r="8" fill="#9333ea" stroke="#0f172a" strokeWidth="1.5" />
            <text x="203" y="76" fontSize="8.5" fontWeight="bold" fill="#6b21a8">KMnO₄(s)</text>
            <text x="72" y="99" fontSize="9" fontWeight="bold" fill="#334155">Filter paper moistened with Liquid X</text>
          </svg>
        );
      case 'diag_w2_migration_cuso4':
        return (
          <svg viewBox="0 0 330 112" className="w-full max-w-sm mx-auto">
            <rect x="35" y="36" width="260" height="44" rx="4" fill="#f8fafc" stroke="#0f172a" strokeWidth="2" />
            <rect x="35" y="36" width="24" height="44" fill="#334155" />
            <rect x="271" y="36" width="24" height="44" fill="#dc2626" />
            <text x="32" y="27" fontSize="10.5" fontWeight="bold" fill="#0f172a">Electrode P (−)</text>
            <text x="232" y="27" fontSize="10.5" fontWeight="bold" fill="#dc2626">Electrode Q (+)</text>
            <line x1="165" y1="36" x2="165" y2="80" stroke="#94a3b8" strokeDasharray="3 3" strokeWidth="1.5" />
            <circle cx="165" cy="48" r="6.5" fill="#2563eb" stroke="#0f172a" />
            <text x="176" y="51" fontSize="8.5" fontWeight="bold" fill="#1d4ed8">CuSO₄(s)</text>
            <circle cx="165" cy="68" r="6.5" fill="#9333ea" stroke="#0f172a" />
            <text x="176" y="71" fontSize="8.5" fontWeight="bold" fill="#7e22ce">KMnO₄(s)</text>
            <text x="64" y="99" fontSize="9" fontWeight="bold" fill="#334155">Filter paper moistened with Na₂SO₄(aq)</text>
          </svg>
        );
      case 'diag_ion_migration':
        return (
          <svg viewBox="0 0 320 110" className="w-full max-w-sm mx-auto">
            <rect x="35" y="35" width="250" height="44" rx="4" fill="#f8fafc" stroke="#0f172a" strokeWidth="2" />
            <rect x="35" y="35" width="24" height="44" fill="#334155" />
            <rect x="261" y="35" width="24" height="44" fill="#dc2626" />
            <text x="36" y="27" fontSize="11" fontWeight="bold" fill="#0f172a">(−) Negative</text>
            <text x="228" y="27" fontSize="11" fontWeight="bold" fill="#dc2626">(+) Positive</text>
            <circle cx="160" cy="57" r="7" fill="#a855f7" opacity="0.4" />
            <ellipse cx="205" cy="57" rx="14" ry="8" fill="#9333ea" />
            <text x="180" y="75" fontSize="8.5" fontWeight="bold" fill="#6b21a8">Purple spot ➔</text>
            <text x="72" y="60" fontSize="8.5" fontWeight="bold" fill="#64748b">← ? (No colour)</text>
            <text x="58" y="98" fontSize="9" fontWeight="bold" fill="#334155">Acidified KMnO₄(aq) on Na₂SO₄(aq) paper</text>
          </svg>
        );
      case 'diag_nh4_dative':
        return (
          <svg viewBox="0 0 300 115" className="w-full max-w-xs mx-auto">
            <rect x="35" y="15" width="115" height="85" rx="8" fill="#fef9c3" stroke="#0f172a" strokeWidth="2" />
            <text x="153" y="28" fontSize="14" fontWeight="bold" fill="#0f172a">+</text>
            <text x="84" y="62" fontSize="15" fontWeight="bold" fill="#1e3a8a">N</text>
            <text x="84" y="30" fontSize="13" fontWeight="bold">H</text>
            <text x="52" y="62" fontSize="13" fontWeight="bold">H</text>
            <text x="84" y="94" fontSize="13" fontWeight="bold">H</text>
            <text x="126" y="62" fontSize="13" fontWeight="bold" fill="#be123c">H</text>
            <line x1="90" y1="45" x2="90" y2="34" stroke="#0f172a" strokeWidth="2" />
            <line x1="66" y1="57" x2="80" y2="57" stroke="#0f172a" strokeWidth="2" />
            <line x1="90" y1="67" x2="90" y2="79" stroke="#0f172a" strokeWidth="2" />
            <line x1="100" y1="57" x2="122" y2="57" stroke="#be123c" strokeWidth="2.5" />
            <polygon points="122,57 116,53 116,61" fill="#be123c" />
            <rect x="185" y="30" width="75" height="58" rx="8" fill="#dcfce7" stroke="#0f172a" strokeWidth="2" />
            <text x="202" y="64" fontSize="13" fontWeight="bold" fill="#15803d">Cl / Br</text>
            <text x="263" y="38" fontSize="15" fontWeight="bold">−</text>
          </svg>
        );
      case 'diag_molten_pbbr2':
        return (
          <svg viewBox="0 0 300 120" className="w-full max-w-xs mx-auto">
            <rect x="112" y="10" width="76" height="16" rx="4" fill="#fef08a" stroke="#0f172a" strokeWidth="2" />
            <text x="123" y="22" fontSize="10" fontWeight="bold">d.c. + Bulb</text>
            <line x1="130" y1="26" x2="130" y2="78" stroke="#1e293b" strokeWidth="5" />
            <line x1="170" y1="26" x2="170" y2="78" stroke="#1e293b" strokeWidth="5" />
            <path d="M100 52 L112 95 L188 95 L200 52 Z" fill="none" stroke="#0f172a" strokeWidth="2.5" />
            <path d="M106 72 L194 72 L188 94 L112 94 Z" fill="#fed7aa" />
            <text x="122" y="87" fontSize="10" fontWeight="bold" fill="#9a3412">PbBr₂(s / l)</text>
            <text x="120" y="113" fontSize="10" fontWeight="bold" fill="#dc2626">🔥 Heat to melt</text>
          </svg>
        );
      case 'diag_w2_cond_table':
        return (
          <svg viewBox="0 0 360 126" className="w-full max-w-md mx-auto">
            <rect x="6" y="6" width="348" height="114" rx="6" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
            <rect x="6" y="6" width="348" height="22" rx="4" fill="#1e293b" />
            <text x="16" y="21" fontSize="8.8" fontWeight="bold" fill="#fde047">Sub. | m.p.(°C) | b.p.(°C) | Solid Cond. | Molten Cond. | In Water</text>
            {[
              ['P', '801', '1465', 'Poor', 'Good', 'Soluble; conducts'],
              ['Q', '1710', '2230', 'Poor', 'Poor', 'Insoluble'],
              ['R', '−114', '−85', 'Poor', 'Poor (liq.)', 'Reacts; conducts'],
              ['S', '660', '2470', 'Good', 'Good', 'Insoluble']
            ].map((r, idx) => (
              <g key={r[0]}>
                <line x1="8" y1={28 + idx * 23} x2="352" y2={28 + idx * 23} stroke="#e2e8f0" />
                <text x="18" y={44 + idx * 23} fontSize="9" fontWeight="bold" fill="#0f172a">{r[0]}</text>
                <text x="52" y={44 + idx * 23} fontSize="9" fontFamily="monospace">{r[1]}</text>
                <text x="102" y={44 + idx * 23} fontSize="9" fontFamily="monospace">{r[2]}</text>
                <text x="155" y={44 + idx * 23} fontSize="9" fontWeight="bold" fill={r[3] === 'Good' ? '#15803d' : '#b91c1c'}>{r[3]}</text>
                <text x="214" y={44 + idx * 23} fontSize="9" fontWeight="bold" fill={r[4] === 'Good' ? '#15803d' : '#b91c1c'}>{r[4]}</text>
                <text x="272" y={44 + idx * 23} fontSize="8.3" fontWeight="bold" fill="#334155">{r[5]}</text>
              </g>
            ))}
          </svg>
        );
      case 'diag_w2_carbon_lattices':
        return (
          <svg viewBox="0 0 340 125" className="w-full max-w-md mx-auto">
            {/* Diamond 3D Tetrahedral */}
            <rect x="10" y="10" width="150" height="105" rx="8" fill="#f8fafc" stroke="#0f172a" strokeWidth="2" />
            <text x="85" y="26" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#1e3a8a">Diamond (3D Giant Covalent)</text>
            <line x1="85" y1="40" x2="85" y2="64" stroke="#0f172a" strokeWidth="2.2" />
            <line x1="85" y1="64" x2="58" y2="86" stroke="#0f172a" strokeWidth="2.2" />
            <line x1="85" y1="64" x2="112" y2="86" stroke="#0f172a" strokeWidth="2.2" />
            <line x1="85" y1="64" x2="92" y2="94" stroke="#0f172a" strokeWidth="2.2" />
            {[[85,40],[85,64],[58,86],[112,86],[92,94]].map(([cx,cy], i) => (
              <circle key={i} cx={cx} cy={cy} r="5.5" fill="#38bdf8" stroke="#0f172a" strokeWidth="1.8" />
            ))}
            <text x="85" y="109" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#475569">1 C bonded to 4 C (0 free e⁻)</text>
            {/* Graphite Layered Hexagons */}
            <rect x="180" y="10" width="150" height="105" rx="8" fill="#fefce8" stroke="#0f172a" strokeWidth="2" />
            <text x="255" y="26" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#92400e">Graphite (Layered + Free e⁻)</text>
            <polygon points="215,46 235,39 258,46 250,55 225,55" fill="none" stroke="#0f172a" strokeWidth="2" />
            <polygon points="258,46 278,39 298,46 290,55 250,55" fill="none" stroke="#0f172a" strokeWidth="2" />
            <polygon points="215,82 235,75 258,82 250,91 225,91" fill="none" stroke="#0f172a" strokeWidth="2" />
            <polygon points="258,82 278,75 298,82 290,91 250,91" fill="none" stroke="#0f172a" strokeWidth="2" />
            <line x1="235" y1="55" x2="235" y2="75" stroke="#dc2626" strokeDasharray="3 2" strokeWidth="1.6" />
            <line x1="278" y1="55" x2="278" y2="75" stroke="#dc2626" strokeDasharray="3 2" strokeWidth="1.6" />
            <text x="255" y="109" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#b91c1c">Weak vdW between layers + e⁻</text>
          </svg>
        );
      case 'diag_w2_sio2_co2':
        return (
          <svg viewBox="0 0 340 120" className="w-full max-w-md mx-auto">
            {/* Quartz SiO2 */}
            <rect x="10" y="10" width="152" height="100" rx="8" fill="#fff7ed" stroke="#0f172a" strokeWidth="2" />
            <text x="86" y="25" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#9a3412">Quartz SiO₂ (Giant Covalent)</text>
            <line x1="86" y1="38" x2="86" y2="62" stroke="#0f172a" strokeWidth="2" />
            <line x1="86" y1="62" x2="56" y2="84" stroke="#0f172a" strokeWidth="2" />
            <line x1="86" y1="62" x2="116" y2="84" stroke="#0f172a" strokeWidth="2" />
            <circle cx="86" cy="62" r="6.5" fill="#f59e0b" stroke="#0f172a" strokeWidth="1.8" />
            <circle cx="86" cy="38" r="4.5" fill="#ef4444" stroke="#0f172a" />
            <circle cx="56" cy="84" r="4.5" fill="#ef4444" stroke="#0f172a" />
            <circle cx="116" cy="84" r="4.5" fill="#ef4444" stroke="#0f172a" />
            <text x="86" y="103" textAnchor="middle" fontSize="8" fontWeight="bold">Si(4 bonds), O(2 bonds)</text>
            {/* CO2 Discrete Molecules */}
            <rect x="178" y="10" width="152" height="100" rx="8" fill="#f0f9ff" stroke="#0f172a" strokeWidth="2" />
            <text x="254" y="25" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#0369a1">CO₂ (Simple Molecular)</text>
            <text x="200" y="54" fontSize="11" fontWeight="bold">O=C=O</text>
            <text x="256" y="82" fontSize="11" fontWeight="bold">O=C=O</text>
            <line x1="238" y1="56" x2="262" y2="70" stroke="#0284c7" strokeDasharray="3 2" strokeWidth="1.8" />
            <text x="254" y="103" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#0369a1">Weak van der Waals’ forces</text>
          </svg>
        );
      case 'diag_w2_nacl_lattice':
        return (
          <svg viewBox="0 0 300 120" className="w-full max-w-xs mx-auto">
            <rect x="85" y="28" width="76" height="68" fill="none" stroke="#64748b" strokeWidth="1.8" />
            <rect x="115" y="14" width="76" height="68" fill="none" stroke="#0f172a" strokeWidth="1.8" />
            <line x1="85" y1="28" x2="115" y2="14" stroke="#475569" strokeWidth="1.8" />
            <line x1="161" y1="28" x2="191" y2="14" stroke="#475569" strokeWidth="1.8" />
            <line x1="85" y1="96" x2="115" y2="82" stroke="#475569" strokeWidth="1.8" />
            <line x1="161" y1="96" x2="191" y2="82" stroke="#475569" strokeWidth="1.8" />
            {[[85,28,1],[161,28,0],[85,96,0],[161,96,1],[115,14,0],[191,14,1],[115,82,1],[191,82,0]].map(([cx,cy,isNa], i) => (
              <circle
                key={i}
                cx={cx}
                cy={cy}
                r={isNa ? 5.5 : 7.5}
                fill={isNa ? '#f59e0b' : '#22c55e'}
                stroke="#0f172a"
                strokeWidth="1.6"
              />
            ))}
            <circle cx="222" cy="40" r="5" fill="#f59e0b" stroke="#0f172a" />
            <text x="233" y="44" fontSize="9.5" fontWeight="bold">Na⁺ (6:6)</text>
            <circle cx="222" cy="66" r="7" fill="#22c55e" stroke="#0f172a" />
            <text x="233" y="70" fontSize="9.5" fontWeight="bold">Cl⁻ (No molecules!)</text>
          </svg>
        );

      // ---------------- WORLDS 5 – 14 DIAGRAMS ----------------
      case 'diag_cracking':
        return (
          <svg viewBox="0 0 340 125" className="w-full max-w-sm mx-auto">
            <rect x="25" y="32" width="135" height="24" rx="5" fill="#f8fafc" stroke="#0f172a" strokeWidth="2.2" />
            <rect x="29" y="35" width="32" height="18" rx="3" fill="#fde68a" stroke="#b45309" />
            <text x="31" y="25" fontSize="8.5" fontWeight="bold">Paraffin wool</text>
            <polygon points="95,53 105,39 116,53" fill="#d97706" />
            <polygon points="115,53 126,41 135,53" fill="#b45309" />
            <text x="86" y="73" fontSize="9.5" fontWeight="bold" fill="#dc2626">🔥 Strong Heat (Porcelain)</text>
            <path d="M160 44 L205 44 L235 98 L268 98" fill="none" stroke="#0f172a" strokeWidth="2.5" />
            <rect x="215" y="74" width="95" height="38" fill="#bae6fd" stroke="#0f172a" strokeWidth="2" />
            <rect x="252" y="30" width="26" height="72" rx="4" fill="#e0f2fe" stroke="#0f172a" strokeWidth="2" />
            <text x="240" y="23" fontSize="9" fontWeight="bold" fill="#0369a1">Cracked gas</text>
          </svg>
        );
      case 'diag_chemical_cell':
        return (
          <svg viewBox="0 0 320 125" className="w-full max-w-sm mx-auto">
            <circle cx="160" cy="18" r="12" fill="#fef08a" stroke="#0f172a" strokeWidth="2" />
            <text x="155" y="22" fontSize="11" fontWeight="bold">V</text>
            <path d="M75 50 L75 18 L148 18 M172 18 L245 18 L245 50" fill="none" stroke="#0f172a" strokeWidth="2" />
            <rect x="45" y="55" width="75" height="55" fill="#f1f5f9" stroke="#0f172a" strokeWidth="2" />
            <rect x="200" y="55" width="75" height="55" fill="#bae6fd" stroke="#0f172a" strokeWidth="2" />
            <rect x="68" y="42" width="14" height="52" fill="#94a3b8" stroke="#0f172a" strokeWidth="2" />
            <rect x="238" y="42" width="14" height="52" fill="#ea580c" stroke="#0f172a" strokeWidth="2" />
            <path d="M105 75 L105 42 L215 42 L215 75" fill="none" stroke="#ca8a04" strokeWidth="7" />
            <text x="115" y="37" fontSize="9" fontWeight="bold" fill="#854d0e">KNO₃(aq) Salt Bridge</text>
            <text x="50" y="121" fontSize="9.5" fontWeight="bold">Mg / Mg²⁺(aq)</text>
            <text x="205" y="121" fontSize="9.5" fontWeight="bold" fill="#0369a1">Cu / Cu²⁺(aq)</text>
          </svg>
        );
      case 'diag_electrolysis_brine':
        return (
          <svg viewBox="0 0 330 115" className="w-full max-w-sm mx-auto">
            <rect x="20" y="28" width="130" height="72" rx="6" fill="#ecfeff" stroke="#0f172a" strokeWidth="2" />
            <text x="30" y="20" fontSize="10" fontWeight="bold">Cell 1: Carbon Electrodes</text>
            <rect x="48" y="22" width="10" height="50" fill="#1e293b" />
            <rect x="110" y="22" width="10" height="50" fill="#1e293b" />
            <text x="36" y="90" fontSize="9.5" fontWeight="bold" fill="#0e7490">Conc. NaCl(aq) (Brine)</text>
            <rect x="180" y="28" width="130" height="72" rx="6" fill="#dbeafe" stroke="#0f172a" strokeWidth="2" />
            <text x="190" y="20" fontSize="10" fontWeight="bold">Cell 2: Copper Electrodes</text>
            <rect x="208" y="22" width="10" height="50" fill="#ea580c" />
            <rect x="270" y="22" width="10" height="50" fill="#ea580c" />
            <text x="215" y="90" fontSize="9.5" fontWeight="bold" fill="#1d4ed8">CuSO₄(aq) (Blue)</text>
          </svg>
        );
      case 'diag_enthalpy_cycle':
        return (
          <svg viewBox="0 0 320 120" className="w-full max-w-sm mx-auto">
            <rect x="15" y="14" width="110" height="28" rx="6" fill="#fef9c3" stroke="#0f172a" strokeWidth="2" />
            <text x="24" y="32" fontSize="10" fontWeight="bold">Elements + O₂(g)</text>
            <rect x="195" y="14" width="110" height="28" rx="6" fill="#dcfce7" stroke="#0f172a" strokeWidth="2" />
            <text x="203" y="32" fontSize="10" fontWeight="bold">Compound + O₂(g)</text>
            <line x1="125" y1="28" x2="195" y2="28" stroke="#0f172a" strokeWidth="2" />
            <text x="145" y="22" fontSize="10" fontWeight="bold" fill="#b91c1c">ΔH°f = ?</text>
            <rect x="100" y="84" width="120" height="26" rx="6" fill="#e0f2fe" stroke="#0f172a" strokeWidth="2" />
            <text x="118" y="101" fontSize="10" fontWeight="bold">CO₂(g) + H₂O(l)</text>
            <line x1="70" y1="42" x2="135" y2="84" stroke="#0369a1" strokeWidth="2" />
            <text x="25" y="70" fontSize="9.5" fontWeight="bold" fill="#0369a1">ΣΔH°c(elements)</text>
            <line x1="250" y1="42" x2="185" y2="84" stroke="#15803d" strokeWidth="2" />
            <text x="218" y="70" fontSize="9.5" fontWeight="bold" fill="#15803d">ΔH°c(comp)</text>
          </svg>
        );
      case 'diag_rate_curve':
        return (
          <svg viewBox="0 0 300 125" className="w-full max-w-xs mx-auto">
            <line x1="40" y1="105" x2="275" y2="105" stroke="#0f172a" strokeWidth="2" />
            <line x1="40" y1="105" x2="40" y2="15" stroke="#0f172a" strokeWidth="2" />
            <path d="M40 105 Q105 38 190 38 L265 38" fill="none" stroke="#2563eb" strokeWidth="2.5" />
            <text x="165" y="54" fontSize="9.5" fontWeight="bold" fill="#1d4ed8">Curve X (1.0 M HCl)</text>
            <path d="M40 105 Q72 38 130 38 L265 38" fill="none" stroke="#dc2626" strokeDasharray="5 3" strokeWidth="2.5" />
            <text x="72" y="28" fontSize="9.5" fontWeight="bold" fill="#dc2626">Curve Y (?)</text>
            <text x="135" y="120" fontSize="9.5" fontWeight="bold">Time / s</text>
            <text x="6" y="24" fontSize="9" fontWeight="bold">Vol H₂</text>
          </svg>
        );
      case 'diag_reflux_distil':
        return (
          <svg viewBox="0 0 320 115" className="w-full max-w-sm mx-auto">
            <rect x="20" y="14" width="125" height="88" rx="8" fill="#fffbeb" stroke="#0f172a" strokeWidth="2" />
            <text x="35" y="30" fontSize="10" fontWeight="bold" fill="#b45309">Reflux (Open Top)</text>
            <rect x="75" y="36" width="14" height="32" fill="#bae6fd" stroke="#0f172a" strokeWidth="1.8" />
            <circle cx="82" cy="82" r="14" fill="#fde68a" stroke="#0f172a" strokeWidth="2" />
            <rect x="175" y="14" width="125" height="88" rx="8" fill="#f0fdf4" stroke="#0f172a" strokeWidth="2" />
            <text x="190" y="30" fontSize="10" fontWeight="bold" fill="#15803d">LiAlH₄ Reduction</text>
            <text x="186" y="55" fontSize="9.5" fontWeight="bold">1. LiAlH₄, dry ether</text>
            <text x="186" y="74" fontSize="9.5" fontWeight="bold">2. H⁺(aq)</text>
            <text x="186" y="92" fontSize="9" fill="#475569">RCOOH ➔ RCH₂OH</text>
          </svg>
        );
      case 'diag_period3_mp':
        return (
          <svg viewBox="0 0 320 125" className="w-full max-w-sm mx-auto">
            <line x1="35" y1="102" x2="295" y2="102" stroke="#0f172a" strokeWidth="2" />
            <line x1="35" y1="102" x2="35" y2="14" stroke="#0f172a" strokeWidth="2" />
            <polyline points="50,92 82,70 114,68 146,18 178,94 210,87 242,99 274,101" fill="none" stroke="#dc2626" strokeWidth="2.5" />
            {['Na', 'Mg', 'Al', 'Si', 'P₄', 'S₈', 'Cl₂', 'Ar'].map((el, i) => (
              <g key={el}>
                <circle cx={50 + i * 32} cy={[92, 70, 68, 18, 94, 87, 99, 101][i]} r="3.5" fill="#0f172a" />
                <text x={43 + i * 32} y="116" fontSize="9.5" fontWeight="bold">{el}</text>
              </g>
            ))}
            <text x="153" y="23" fontSize="9.5" fontWeight="bold" fill="#dc2626">Peak: Giant covalent Si</text>
          </svg>
        );
      case 'diag_boltzmann':
        return (
          <svg viewBox="0 0 310 125" className="w-full max-w-xs mx-auto">
            <line x1="35" y1="105" x2="285" y2="105" stroke="#0f172a" strokeWidth="2" />
            <line x1="35" y1="105" x2="35" y2="15" stroke="#0f172a" strokeWidth="2" />
            <path d="M35 105 Q85 8 155 75 T275 103" fill="none" stroke="#2563eb" strokeWidth="2.5" />
            <text x="82" y="28" fontSize="10" fontWeight="bold" fill="#1d4ed8">T₁ (Lower T)</text>
            <path d="M35 105 Q120 34 195 72 T282 97" fill="none" stroke="#dc2626" strokeWidth="2.5" />
            <text x="148" y="45" fontSize="10" fontWeight="bold" fill="#dc2626">T₂ (Higher T)</text>
            <line x1="215" y1="22" x2="215" y2="105" stroke="#0f172a" strokeDasharray="4 3" strokeWidth="2" />
            <text x="219" y="34" fontSize="10" fontWeight="bold">Ea</text>
            <text x="120" y="120" fontSize="9.5" fontWeight="bold">Kinetic Energy E</text>
          </svg>
        );
      case 'diag_ir_spectrum':
        return (
          <svg viewBox="0 0 320 125" className="w-full max-w-sm mx-auto">
            <rect x="35" y="15" width="260" height="88" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
            <path d="M40 28 L135 28 L142 46 L148 28 L195 28 L203 93 L211 28 L255 32 L262 55 L268 30 L290 28" fill="none" stroke="#7c3aed" strokeWidth="2.4" />
            <text x="62" y="48" fontSize="9" fontWeight="bold" fill="#15803d">No broad O–H (2500–3550)</text>
            <text x="172" y="100" fontSize="9.5" fontWeight="bold" fill="#b91c1c">1740 cm⁻¹ (C=O)</text>
            <text x="35" y="117" fontSize="9" fontWeight="bold">4000</text>
            <text x="115" y="117" fontSize="9" fontWeight="bold">3000</text>
            <text x="190" y="117" fontSize="9" fontWeight="bold">1740</text>
            <text x="268" y="117" fontSize="9" fontWeight="bold">1000 cm⁻¹</text>
          </svg>
        );
      case 'diag_mass_spec':
        return (
          <svg viewBox="0 0 310 125" className="w-full max-w-xs mx-auto">
            <line x1="40" y1="102" x2="285" y2="102" stroke="#0f172a" strokeWidth="2" />
            <line x1="40" y1="102" x2="40" y2="16" stroke="#0f172a" strokeWidth="2" />
            <line x1="95" y1="102" x2="95" y2="52" stroke="#2563eb" strokeWidth="3.5" />
            <text x="86" y="47" fontSize="9.5" fontWeight="bold" fill="#1d4ed8">29</text>
            <line x1="170" y1="102" x2="170" y2="22" stroke="#dc2626" strokeWidth="4" />
            <text x="135" y="17" fontSize="9.5" fontWeight="bold" fill="#dc2626">57 (100% Base Peak)</text>
            <line x1="245" y1="102" x2="245" y2="66" stroke="#0f172a" strokeWidth="3.5" />
            <text x="230" y="60" fontSize="9.5" fontWeight="bold">86 (M⁺)</text>
            <text x="150" y="118" fontSize="9.5" fontWeight="bold">m / z</text>
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div className="bg-slate-50 border-2 border-slate-950 rounded-xl p-3 my-2 shadow-inner">
      {renderSvg()}
    </div>
  );
};
