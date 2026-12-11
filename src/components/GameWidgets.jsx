// Replace ONLY the ChemDiagramBox component inside src/components/GameWidgets.jsx:
export const ChemDiagramBox = ({ diagramId }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
    setZoomed(false);
  }, [diagramId]);

  if (!diagramId) return null;

  // Supports '/diagrams/w1/q12.png' OR '/diagrams/w1/q12.png|diag_air_column' (PNG with SVG fallback)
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
              <img src={primaryId} alt="Zoomed Diagram" className="max-h-[78vh] w-auto mx-auto object-contain" />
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
      case 'diag_air_column':
        return (
          <svg viewBox="0 0 320 130" className="w-full max-w-sm mx-auto">
            <rect x="115" y="12" width="70" height="106" rx="8" fill="#e0f2fe" stroke="#0f172a" strokeWidth="2.5" />
            <line x1="115" y1="46" x2="185" y2="46" stroke="#0284c7" strokeDasharray="4 3" strokeWidth="1.5" />
            <line x1="115" y1="82" x2="185" y2="82" stroke="#0284c7" strokeDasharray="4 3" strokeWidth="1.5" />
            <path d="M35 98 L115 98" stroke="#0f172a" strokeWidth="2.5" />
            <text x="15" y="92" fontSize="10" fontWeight="bold" fill="#0f172a">Liquid air (−200°C)</text>
            <text x="15" y="108" fontSize="9" fill="#475569">(H₂O &amp; CO₂ removed)</text>
            <path d="M185 28 L235 28" stroke="#0f172a" strokeWidth="2.5" />
            <text x="240" y="32" fontSize="10" fontWeight="bold" fill="#0369a1">Top: Gas X (−196°C)</text>
            <path d="M185 64 L235 64" stroke="#0f172a" strokeWidth="2" />
            <text x="240" y="68" fontSize="10" fontWeight="bold" fill="#334155">Mid: Ar (−186°C)</text>
            <path d="M185 102 L235 102" stroke="#0f172a" strokeWidth="2.5" />
            <text x="240" y="106" fontSize="10" fontWeight="bold" fill="#b91c1c">Bottom: O₂ (−183°C)</text>
          </svg>
        );
      case 'diag_ion_migration':
        return (
          <svg viewBox="0 0 320 110" className="w-full max-w-sm mx-auto">
            <rect x="35" y="35" width="250" height="44" rx="4" fill="#f8fafc" stroke="#0f172a" strokeWidth="2" />
            <rect x="35" y="35" width="24" height="44" fill="#334155" />
            <rect x="261" y="35" width="24" height="44" fill="#dc2626" />
            <text x="41" y="27" fontSize="12" fontWeight="bold" fill="#0f172a">(−) Cathode</text>
            <text x="235" y="27" fontSize="12" fontWeight="bold" fill="#dc2626">(+) Anode</text>
            <circle cx="160" cy="57" r="7" fill="#a855f7" opacity="0.45" />
            <ellipse cx="205" cy="57" rx="14" ry="8" fill="#9333ea" />
            <text x="182" y="75" fontSize="9" fontWeight="bold" fill="#6b21a8">Purple spot ➔</text>
            <text x="82" y="60" fontSize="9" fontWeight="bold" fill="#64748b">← ? (No colour)</text>
            <text x="72" y="98" fontSize="9.5" fontWeight="bold" fill="#334155">Filter paper moistened with Na₂SO₄(aq)</text>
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
            <rect x="185" y="30" width="70" height="58" rx="8" fill="#dcfce7" stroke="#0f172a" strokeWidth="2" />
            <text x="211" y="64" fontSize="15" fontWeight="bold" fill="#15803d">Cl</text>
            <text x="259" y="38" fontSize="15" fontWeight="bold">−</text>
          </svg>
        );
      case 'diag_molten_pbbr2':
        return (
          <svg viewBox="0 0 300 120" className="w-full max-w-xs mx-auto">
            <rect x="115" y="10" width="70" height="16" rx="4" fill="#fef08a" stroke="#0f172a" strokeWidth="2" />
            <text x="126" y="22" fontSize="10" fontWeight="bold">d.c. + Bulb</text>
            <line x1="130" y1="26" x2="130" y2="78" stroke="#1e293b" strokeWidth="5" />
            <line x1="170" y1="26" x2="170" y2="78" stroke="#1e293b" strokeWidth="5" />
            <path d="M100 52 L112 95 L188 95 L200 52 Z" fill="none" stroke="#0f172a" strokeWidth="2.5" />
            <path d="M106 72 L194 72 L188 94 L112 94 Z" fill="#fed7aa" />
            <text x="122" y="87" fontSize="10" fontWeight="bold" fill="#9a3412">Substance X</text>
            <text x="126" y="113" fontSize="10" fontWeight="bold" fill="#dc2626">🔥 Heat / Melt</text>
          </svg>
        );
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
