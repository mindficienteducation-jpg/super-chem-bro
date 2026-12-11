// src/data/misconceptionsData.js

const defMisc = (id, stageCode, topicEn, topicZh, tauntEn, tauntZh, rebuttalEn, rebuttalZh, katEn, katZh) => ({
  id,
  stageCode,
  topic: { en: topicEn, zh: topicZh },
  taunt: { en: tauntEn, zh: tauntZh },
  rebuttal: { en: rebuttalEn, zh: rebuttalZh },
  katTip: { en: katEn, zh: katZh }
});

// ============================================================================
// ALL 74 HKDSE CHEMISTRY MISCONCEPTIONS (30 MAIN/BOSS + 44 SUB-STAGE MINIONS)
// ============================================================================
export const MISCONCEPTIONS_LIST = [
  // ---------------- PROLOGUE (M01 - M02) ----------------
  defMisc(
    'M01',
    'PROLOGUE-1',
    'Pure Gaseous HCl(g) vs HCl(aq)',
    '純氣態 HCl(g) 與水溶液導電迷思',
    'Pure gaseous hydrogen chloride HCl(g) (or HCl in methylbenzene) contains H⁺ ions, so it conducts electricity and turns dry blue litmus paper red!',
    '純氣態氯化氫 HCl(g)（或者溶於甲基苯嘅 HCl）入面已經有 H⁺ 離子，所以識導電兼令乾藍色石蕊試紙變紅！',
    'Wrong! Pure HCl(g) consists solely of simple covalent molecules with NO mobile ions. Only in the presence of water does HCl(g) ionise to form mobile H⁺(aq) and Cl⁻(aq) ions!',
    '大錯特錯！純氣態 HCl(g) 只由簡單共價分子組成，絕無自由流動離子；必須有水存在，HCl(g) 先會電離（ionise）出自由流動嘅 H⁺(aq) 同 Cl⁻(aq)！',
    'Exam Keyword: Watch out for "dry / gaseous HCl(g)" vs "aqueous HCl(aq)"—acidic properties only appear when water is present!',
    '審題字眼：睇清楚係「乾／氣態 HCl(g)」定「水溶液 HCl(aq)」——酸嘅性質必須有水電離出 H⁺(aq) 先會顯現！'
  ),
  defMisc(
    'M02',
    'PROLOGUE-2',
    'Group 0 Helium Duplet Trap',
    '第 0 族氦氣二隅體陷阱',
    'Every single Group 0 noble gas element has 8 electrons in its outermost shell!',
    '所有第 0 族貴氣體元素，最外層電子殼都一定有 8 粒電子！',
    'Forgot Helium?! Helium (He) is in Group 0, yet its outermost (and only) shell holds just 2 electrons—a stable duplet, NOT an octet!',
    '漏咗氦氣（He）呀？！He 屬於第 0 族，但最外層只有 2 粒電子（二隅體 duplet，並非八隅體 octet）！',
    'Exam Keyword: Whenever a statement says "ALL Group 0 elements have an octet / 8 outermost electrons", eliminate it immediately!',
    '審題字眼：凡係陳述句寫「所有（ALL）第 0 族元素最外層均有 8 粒電子」，即刻打交叉刪走！'
  ),

  // ---------------- 14 WORLD BOSSES: ENTRY & 7-HP HALF-HEALTH (M03 - M30) ----------------
  defMisc(
    'M03',
    '1-BOSS',
    'Excess CO₂(g) in Limewater',
    '過量 CO₂(g) 通入石灰水陷阱',
    'Bubbling EXCESS carbon dioxide CO₂(g) continuously into limewater keeps a permanent milky white precipitate forever!',
    '將過量二氧化碳 CO₂(g) 持續通入石灰水，杯嘢會一直保持乳濁白色沉澱唔會變！',
    'Not with EXCESS CO₂! Limewater turns milky first due to insoluble CaCO₃(s), then redissolves in excess CO₂(g) and H₂O(l) to form soluble, colourless Ca(HCO₃)₂(aq)!',
    '過量就會變返清！石灰水先生成難溶 CaCO₃(s) 變乳濁，但持續通入過量 CO₂(g) 會再反應生成可溶無色嘅碳酸氫鈣 Ca(HCO₃)₂(aq)！',
    'Exam Keyword: Circle the word "EXCESS (過量)"—milky first, then turns clear/colourless again!',
    '審題字眼：見到「excess / 過量」即刻圈住——先變乳濁（milky），後重新溶解變清澈無色！'
  ),
  defMisc(
    'M04',
    '1-BOSS-7HP',
    'Test for Presence vs Purity of Water',
    '測試含水 vs 證實純水',
    '7 HP Desperate Hex! Turning dry blue cobalt(II) chloride paper pink proves my potion is 100% PURE water!',
    '半血陰招！乾藍色氯化鈷試紙變粉紅色，就鐵證呢杯係 100% 純水！',
    'Nice try! Dry CoCl₂ paper (or anhydrous CuSO₄) only proves the PRESENCE of water. Even salty seawater turns it pink! Pure water must boil sharply at 100 °C at 1 atm!',
    '想偷換概念？乾 CoCl₂ 試紙（或無水硫酸銅）只證明「含有水」，連鹹水都會令佢變粉紅！證實純水必須測出喺 1 atm 下沸點精確為 100 °C！',
    'Exam Keyword: "Presence of water" = dry CoCl₂ paper / anhydrous CuSO₄; "Pure water" = sharp b.p. 100 °C!',
    '審題字眼：問「含水（presence）」揀氯化鈷試紙；問「純水（pure）」必揀測定沸點為 100 °C！'
  ),
  defMisc(
    'M05',
    '2-BOSS',
    'Solid vs Molten PbBr₂ Conductivity Wording',
    '固態與熔融溴化鉛 PbBr₂ 導電字眼',
    'Solid lead(II) bromide PbBr₂(s) cannot conduct electricity because it consists of neutral molecules, and melting creates ions!',
    '固態溴化鉛 PbBr₂(s) 唔導電係因為由中性分子組成，加熱熔化嗰陣先至產生離子！',
    'Fatal DSE wording error! Giant ionic lattices ALREADY contain Pb²⁺ and Br⁻ ions—NEVER molecules! In the solid state ions are locked in fixed positions; melting merely makes them mobile!',
    'DSE 頭號扣分字眼！巨型離子結構本身已經有齊 Pb²⁺ 同 Br⁻ 離子——絕無分子！固態唔導電只因離子被強離子鍵固定唔郁得，熔化只係令原有離子變為自由流動（mobile）！',
    'Exam Keyword: Any option saying an ionic compound "contains molecules" is 100% wrong!',
    '審題字眼：任何選項話離子化合物「含有分子（consists of molecules）」都係 100% 必錯陷阱！'
  ),
  defMisc(
    'M06',
    '2-BOSS-7HP',
    'Acidified KMnO₄(aq) Ion Migration',
    '酸化 KMnO₄(aq) 離子遷移無色陽離子陷阱',
    '7 HP Desperate Hex! In the ion migration experiment using acidified KMnO₄(aq), no coloured spot moves to the negative (−) electrode, proving NO cations migrate there!',
    '半血陰招！喺酸化高錳酸鉀溶液 acidified KMnO₄(aq) 離子遷移實驗入面，負極嗰邊完全冇顏色斑點移動，證明根本冇陽離子游去負極！',
    'Both K⁺(aq) and H⁺(aq) cations DO migrate towards the negative electrode! You see no coloured patch simply because both K⁺(aq) and H⁺(aq) are colourless!',
    'K⁺(aq) 同酸入面嘅 H⁺(aq) 陽離子一樣有游向負極！你見唔到有色斑點，純粹因為 K⁺(aq) 同 H⁺(aq) 都係無色（colourless）肉眼睇唔到啫！',
    'Exam Keyword: Acidified KMnO₄(aq) supplies colourless K⁺(aq) & H⁺(aq) migrating to (−), and purple MnO₄⁻(aq) migrating to (+) !',
    '審題字眼：酸化 KMnO₄(aq) 入面無色嘅 K⁺(aq) 及 H⁺(aq) 照樣移向負極 (−)，紫色 MnO₄⁻(aq) 則移向正極 (+)！'
  ),
  defMisc(
    'M07',
    '3-BOSS',
    'Sodium Metal in Aqueous CuSO₄(aq)',
    '金屬鈉放入硫酸銅溶液陷阱',
    'Dropping reactive sodium metal Na(s) into CuSO₄(aq) displaces shiny reddish-brown copper metal Cu(s)!',
    '將超活潑嘅金屬鈉 Na(s) 揼落 CuSO₄(aq) 溶液，實會置換出紅棕色金屬銅 Cu(s)！',
    'Never! Potassium, sodium, and calcium react violently with WATER first to produce H₂(g) and NaOH(aq), which then precipitates blue Cu(OH)₂(s)—no copper metal is displaced!',
    '絕對唔會！鉀、鈉、鈣太活潑，落水會先同「水」劇烈反應釋出 H₂(g) 同 NaOH(aq)，再同 Cu²⁺(aq) 生成藍色 Cu(OH)₂(s) 沉澱，唔會置換出金屬銅！',
    'Exam Keyword: K / Na / Ca + CuSO₄(aq) ➔ colourless gas H₂(g) + blue precipitate Cu(OH)₂(s)!',
    '審題字眼：K / Na / Ca 加落硫酸銅溶液 ➔ 出無色氣泡 H₂(g) ＋ 藍色氫氧化銅 Cu(OH)₂(s) 沉澱！'
  ),
  defMisc(
    'M08',
    '3-BOSS-7HP',
    'Scratched Tin-Plated vs Galvanized Iron',
    '刮花包錫鐵皮 vs 鍍鋅鐵生鏽速率',
    '7 HP Desperate Hex! Even when tin-plated iron food cans get scratched, tin sacrifices itself to protect the iron from rusting!',
    '半血陰招！就算包錫鐵皮罐頭刮花咗露出入面嘅鐵，外層嘅錫依然會犧牲自己保護鐵唔生鏽！',
    'Backwards! Iron is MORE reactive than tin (Fe > Sn). Once scratched, exposed iron loses electrons even faster and rusts MORE rapidly! Only zinc (Zn > Fe) gives sacrificial protection!',
    '完全調轉！鐵活性高過錫（Fe > Sn），一刮花露出鐵，鐵反而更快失去電子「加速生鏽」！只有鍍鋅鐵（Zn > Fe）先有犧牲性保護！',
    'Exam Keyword: Scratched galvanized iron (Zn) = prevents rusting; scratched tin-plated iron (Sn) = speeds up rusting!',
    '審題字眼：刮花鍍鋅鐵（Zn）＝仍防鏽；刮花包錫鐵皮（Sn）＝鐵加速生鏽！'
  ),
  defMisc(
    'M09',
    '4-BOSS',
    'Neutralisation Volume: Weak vs Strong Acid',
    '強酸與弱酸完全中和所需鹼體積',
    '25.0 cm³ of 1.0 M ethanoic acid CH₃COOH(aq) has fewer H⁺(aq) ions, so it needs MUCH LESS NaOH(aq) for complete neutralisation than 25.0 cm³ of 1.0 M HCl(aq)!',
    '25.0 cm³ 嘅 1.0 M 乙酸 CH₃COOH(aq) 電離出咁少 H⁺(aq)，完全中和所需嘅 NaOH(aq) 份量一定少過同體積 1.0 M HCl(aq) 好多！',
    'Equal moles of monobasic acid require the EXACT SAME moles of NaOH! As OH⁻ reacts with H⁺, CH₃COOH continuously ionises until 100% of the acid molecules are neutralised!',
    '兩杯都係等摩耳數嘅一元酸，完全中和所需 NaOH 份量一模一樣！隨住 H⁺ 被消耗，CH₃COOH 電離平衡會不斷右移直到全數被中和！',
    'Exam Keyword: Initial pH, reaction rate, conductivity & heat released differ—but volume of NaOH for neutralisation is IDENTICAL!',
    '審題字眼：初始 pH、速率、導電性同放熱量都唔同——唯獨「完全中和所需 NaOH 體積」完全相同！'
  ),
  defMisc(
    'M10',
    '4-BOSS-7HP',
    'CaCO₃(s) + Dilute H₂SO₄(aq) Coating Effect',
    '大理石加稀硫酸包覆效應陷阱',
    '7 HP Desperate Hex! Reacting marble lumps CaCO₃(s) with dilute sulphuric acid H₂SO₄(aq) generates a steady, abundant supply of CO₂(g)!',
    '半血陰招！用大塊大理石 CaCO₃(s) 加稀硫酸 H₂SO₄(aq) 就可以源源不絕製備大量 CO₂(g)！',
    'Coating effect trap! Insoluble calcium sulphate CaSO₄(s) forms an impervious layer coating the CaCO₃(s) lumps, choking off the reaction almost immediately!',
    '包覆效應陷阱！反應生成難溶嘅硫酸鈣 CaSO₄(s) 會包住大理石表面，阻隔酸液接觸，令反應好快就停止！',
    'Exam Keyword: Never pair CaCO₃ / PbCO₃ with H₂SO₄ or HCl (for Pb) when preparing CO₂—use CaCO₃ + dilute HCl / HNO₃!',
    '審題字眼：製備 CO₂ 切忌用 CaCO₃ 加稀硫酸（生成難溶 CaSO₄ 包覆表面），應改用稀 HCl 或稀 HNO₃！'
  ),
  defMisc(
    'M11',
    '5-BOSS',
    'Alkanes vs Alkenes with Bromine in the Dark',
    '烷烴與烯烴在黑暗中加溴反應',
    'Shaking hexane with bromine (in organic solvent) in a dark cupboard decolourizes the orange-brown bromine immediately!',
    '喺黑房入面將己烷（烷烴）加落溴溶液搖勻，橙啡色嘅溴會即刻褪色！',
    'Alkanes are saturated! Free-radical substitution with bromine requires UV light (sunlight) and decolourizes slowly. Only unsaturated alkenes decolourize bromine rapidly in the dark!',
    '烷烴係飽和烴！同溴進行自由基取代反應必須有紫外光（UV／陽光）先會緩慢褪色；只有含 C=C 嘅烯烴先會喺黑暗中即時加成褪色！',
    'Exam Keyword: "In the dark + immediate decolourization of Br₂" = C=C addition; "Requires UV + misty fumes HBr" = alkane substitution!',
    '審題字眼：「黑暗中即時令溴褪色」＝烯烴加成；「需 UV 光緩慢褪色並出白霧 HBr」＝烷烴取代！'
  ),
  defMisc(
    'M12',
    '5-BOSS-7HP',
    'Addition Polymers Saturation & Molar Mass',
    '加成聚合物雙鍵與摩耳質量迷思',
    '7 HP Desperate Hex! Poly(ethene) and PVC still contain C=C double bonds and possess one exact fixed molar mass!',
    '半血陰招！聚乙烯同 PVC 聚合完仲有 C=C 雙鍵，而且有單一固定嘅摩耳質量！',
    'Double wrong! During addition polymerisation, C=C double bonds open into saturated C–C single bonds, AND polymers are mixtures of macromolecules with variable chain lengths!',
    '雙重謬誤！加成聚合後 C=C 雙鍵已經打開變成飽和 C–C 單鍵（唔會令溴褪色），而且聚合物係不同鏈長大分子嘅混合物，無單一固定摩耳質量！',
    'Exam Keyword: Addition polymers are SATURATED mixtures of varying chain lengths—no fixed melting point or single molar mass!',
    '審題字眼：加成聚合物係「不同鏈長飽和分子嘅混合物」，既無 C=C 雙鍵，亦無單一固定摩耳質量！'
  ),
  defMisc(
    'M13',
    '6-BOSS',
    'Bond Polarity vs Overall Molecular Polarity',
    '鍵極性抵消與分子整體極性',
    'Both CCl₄ and CO₂ contain polar covalent bonds, so they are polar molecules whose liquid jets deflect strongly near a charged rod!',
    'CCl₄ 同 CO₂ 入面都有極性共價鍵，所以一定係極性分子，液流會被帶電棒吸引偏轉！',
    'Symmetry cancels the dipoles! CO₂ is linear and CCl₄ is tetrahedral—their identical polar bonds pull symmetrically in opposite directions and cancel out completely into NON-POLAR molecules!',
    '對稱結構會抵消極性！CO₂ 係直線形、CCl₄ 係正四面體形，鍵極性喺空間完全互相抵消（cancel out），整體屬非極性分子，液流絕不偏轉！',
    'Exam Keyword: Polar bonds + symmetrical shape (CO₂, CCl₄, BF₃) = dipoles cancel out ➔ NON-POLAR molecule (no jet deflection)!',
    '審題字眼：有極性鍵＋對稱結構（CO₂、CCl₄、BF₃）＝偶極互相抵消 ➔ 非極性分子（液流唔偏轉）！'
  ),
  defMisc(
    'M14',
    '6-BOSS-7HP',
    'Boiling Point of H₂O vs HF (Number of H-Bonds)',
    'H₂O 與 HF 分子間氫鍵數目與沸點比較',
    '7 HP Desperate Hex! Fluorine is the most electronegative atom, so HF must have a higher boiling point than H₂O!',
    '半血陰招！氟嘅電負性全週期表最高、單條氫鍵最強，所以 HF 嘅沸點一定高過水 H₂O！',
    'Count the hydrogen bonds per molecule! Each H₂O has 2 H atoms and 2 lone pairs on O, forming an average of TWO intermolecular H-bonds per molecule, whereas HF (only 1 H) averages just ONE!',
    '要計每個分子平均形成幾多個氫鍵！每個 H₂O 有 2 粒 H 同 2 對孤電子對，平均形成 2 個分子間氫鍵；HF 得 1 粒 H 平均只形成 1 個，所以水沸點（100 °C）遠高於 HF（19.5 °C）！',
    'Exam Keyword: H₂O averages 2 intermolecular H-bonds per molecule vs 1 in HF / NH₃ ➔ H₂O has the highest b.p.!',
    '審題字眼：必答「平均每個 H₂O 分子可形成 2 個分子間氫鍵，而 HF 只有 1 個」，所以 H₂O 沸點更高！'
  ),
  defMisc(
    'M15',
    '7-BOSS',
    'Electrons vs Mobile Ions in Salt Bridges',
    '鹽橋導電粒子與外電路電子流向',
    'In a Daniell chemical cell, electrons swim right through the salt bridge and aqueous electrolyte to complete the circuit!',
    '喺化學電池放電嗰陣，電子會直接潛水游過鹽橋同電解質溶液去完成電路！',
    'Electrons NEVER swim in water or salt bridges! Electrons flow strictly through the external metallic wire, while MOBILE IONS migrate inside the salt bridge and electrolyte to balance charges!',
    '電子絕對唔會落水游過鹽橋！電子只行「外電路金屬電線」；鹽橋同電解質溶液入面只靠「自由流動離子（mobile ions）」遷移導電及平衡電荷！',
    'Exam Keyword: External circuit = electrons; Electrolyte & salt bridge = mobile ions ONLY!',
    '審題字眼：外電路電線＝電子（electrons）；鹽橋與電解質＝只靠自由流動離子（mobile ions）！'
  ),
  defMisc(
    'M16',
    '7-BOSS-7HP',
    'Concentration Effect in Brine Electrolysis',
    '電解濃氯化鈉溶液的濃度效應',
    '7 HP Desperate Hex! When electrolysing CONCENTRATED NaCl(aq) using carbon electrodes, OH⁻(aq) is lower in the ECS so O₂(g) is released at the anode!',
    '半血陰招！用碳電極電解「濃」氯化鈉溶液嗰陣，OH⁻(aq) 喺電化序位置較低，所以陽極一定放氧氣 O₂(g)！',
    'Concentration effect overrides the ECS here! In concentrated NaCl(aq), the high concentration of Cl⁻(aq) causes Cl⁻(aq) to discharge preferentially at the carbon anode, releasing Cl₂(g)!',
    '濃度效應出場啦！喺濃 NaCl(aq) 入面，由於 Cl⁻(aq) 濃度極高，Cl⁻(aq) 會喺碳陽極優先放電，釋出黃綠色氯氣 Cl₂(g) 而非氧氣！',
    'Exam Keyword: Very dilute NaCl(aq) anode = O₂(g); Concentrated NaCl(aq) (brine) carbon anode = Cl₂(g)!',
    '審題字眼：極稀 NaCl(aq) 陽極出 O₂(g)；濃 NaCl(aq) 碳陽極因「濃度效應」優先出 Cl₂(g)！'
  ),
  defMisc(
    'M17',
    '8-BOSS',
    'Bond-Breaking vs Bond-Forming Energetics',
    '斷鍵吸熱與成鍵放熱基本鐵律',
    'Chemical bonds store energy like tiny bombs—so BREAKING covalent bonds releases huge heat energy!',
    '化學鍵儲住好多能量，所以「斷裂化學鍵（bond breaking）」會釋放大量熱能出嚟！',
    '180 degrees wrong! Overcoming electrostatic attraction to BREAK any chemical bond ALWAYS absorbs energy (endothermic); FORMING new chemical bonds ALWAYS releases energy (exothermic)!',
    '180 度大調轉！克服引力去「斷鍵」必定吸收能量（吸熱 endothermic）；只有「成鍵（bond forming）」先會釋放能量（放熱 exothermic）！',
    'Exam Keyword: Memorise "Break = Take (Endothermic +)" and "Make = Release (Exothermic −)"!',
    '審題字眼：死記口訣「斷鍵必吸熱（+），成鍵必放熱（−）」！'
  ),
  defMisc(
    'M18',
    '8-BOSS-7HP',
    'Enthalpy of Neutralisation of Weak Acids',
    '弱酸中和焓變數值較低的原因',
    '7 HP Desperate Hex! Neutralising 1 mol of CH₃COOH(aq) with 1 mol of NaOH(aq) releases the full 57.3 kJ of heat just like HCl(aq)!',
    '半血陰招！1 mol 弱酸 CH₃COOH(aq) 同 1 mol NaOH(aq) 中和，放熱量同強酸 HCl 一樣足足有 57.3 kJ！',
    'Less heat is released (around 55 kJ mol⁻¹)! Because CH₃COOH is only slightly ionised in water, part of the energy released is absorbed to ionise the remaining CH₃COOH molecules!',
    '放熱量一定少過 57.3 kJ mol⁻¹！因為弱酸喺水中只係微弱電離，中和過程需要「吸收部分能量」去令未電離嘅 CH₃COOH 分子繼續電離！',
    'Exam Keyword: Standard marking phrase—"Some energy is absorbed for the ionisation of weak acid molecules"!',
    '審題字眼：標準得分句——「部分能量被吸收用於弱酸分子的電離（ionisation of weak acid）」！'
  ),
  defMisc(
    'M19',
    '9-BOSS',
    'Effect of Catalyst on Rate vs Total Yield',
    '催化劑對反應速率與最終總產量的影響',
    'Pouring extra MnO₂(s) catalyst into H₂O₂(aq) boosts both the speed AND doubles the final volume of O₂(g) collected!',
    '倒多啲 MnO₂(s) 催化劑落過氧化氫溶液，唔單止反應快咗，連最終收到嘅 O₂(g) 總體積都會多一倍！',
    'A catalyst NEVER increases final yield! It only provides an alternative pathway with lower activation energy to reach completion faster; total O₂(g) depends strictly on moles of H₂O₂!',
    '催化劑絕對唔會增加最終總產量！佢只提供較低活化能嘅另一途徑加快反應速率，最終 O₂(g) 體積只取決於限量反應物 H₂O₂ 嘅摩耳數！',
    'Exam Keyword: Catalyst = steeper initial slope on volume-time graph, SAME horizontal plateau height!',
    '審題字眼：體積—時間圖上，加催化劑＝起點斜率更陡峭，但最終水平線高度（總產量）完全不變！'
  ),
  defMisc(
    'M20',
    '9-BOSS-7HP',
    'Excess Dibasic H₂SO₄ vs Monobasic HCl with Limiting Mg',
    '限量鎂帶加過量硫酸 vs 過量鹽酸的氣體總量',
    '7 HP Desperate Hex! Adding EXCESS 1 M H₂SO₄(aq) to 0.5 g Mg(s) yields twice as much H₂(g) as adding EXCESS 1 M HCl(aq) to 0.5 g Mg(s)!',
    '半血陰招！0.5 g 鎂帶加「過量」1 M H₂SO₄(aq)，收到嘅 H₂(g) 最終總體積係加「過量」1 M HCl(aq) 嘅兩倍！',
    'Both acids are in EXCESS, meaning 0.5 g Mg(s) is the LIMITING REACTANT in both beakers! 1 M H₂SO₄ has double [H⁺(aq)] so its initial rate is faster, yet final H₂(g) volume is identical!',
    '兩杯酸都係「過量」，即係 0.5 g 鎂帶先係限量反應物（limiting reactant）！1 M H₂SO₄ 初始 [H⁺] 高一倍只令初始速率更快，最終 H₂(g) 總體積完全一樣！',
    'Exam Keyword: Always check WHICH reactant is limiting before comparing final gas volumes!',
    '審題字眼：比較最終氣體體積前，第一步永遠先搵邊隻係「限量反應物（limiting reactant）」！'
  ),
  defMisc(
    'M21',
    '10-BOSS',
    'Dynamic Equilibrium Rates vs Concentrations',
    '動態平衡的正逆速率與濃度迷思',
    'Once a reversible reaction reaches dynamic equilibrium, forward and backward reactions halt and [reactants] equals [products]!',
    '當可逆反應達到動態平衡嗰陣，正逆反應就會完全停止，而且反應物濃度必定等於生成物濃度！',
    'Dynamic means NON-STOP! Forward and backward reactions continue at EQUAL non-zero rates (Rf = Rb ≠ 0), keeping all concentrations CONSTANT—not necessarily equal!',
    '動態平衡代表反應從未停止！只係正反應速率等於逆反應速率（Rf = Rb ≠ 0），令各物種濃度「保持不變（constant）」，絕非必定相等！',
    'Exam Keyword: Equilibrium = "Equal rates (Rf = Rb)" and "Constant concentrations" (trap: "equal concentrations")!',
    '審題字眼：平衡兩大鐵律＝「正逆速率相等」＋「各濃度保持不變」（凡寫濃度相等即錯）！'
  ),
  defMisc(
    'M22',
    '10-BOSS-7HP',
    'Compressing 2NO₂(g) ⇌ N₂O₄(g) Colour & Kc Trap',
    '壓縮 2NO₂(g) ⇌ N₂O₄(g) 顏色深淺與 Kc 陷阱',
    '7 HP Desperate Hex! Halving syringe volume for 2NO₂(g) (brown) ⇌ N₂O₄(g) (colourless) increases Kc and makes the final gas paler than before!',
    '半血陰招！將 2NO₂(g)（啡色）⇌ N₂O₄(g)（無色）針筒體積壓縮一半，平衡右移會令 Kc 變大，而且最終啡色淺過未壓縮之前！',
    'Classic double trap! First, Kc changes ONLY with temperature! Second, halving volume instantly doubles [NO₂] (turns dark brown), and shifting right only partially offsets it—final colour is STILL DARKER than initially!',
    '經典雙重陷阱！第一，Kc 只隨溫度改變！第二，體積減半瞬間 [NO₂] 急升一倍令啡色即刻變深，平衡右移只能部分抵消濃度升幅，最終仍比壓縮前深色！',
    'Exam Keyword: Compression of NO₂/N₂O₄ = "Instantly darker brown, then fades slightly, remaining darker than original; Kc unchanged"!',
    '審題字眼：壓縮 NO₂ 針筒必背觀察——「瞬間變深啡，後略為變淺，但最終仍比原色深；Kc 不變」！'
  ),
  defMisc(
    'M23',
    '11-BOSS',
    'Reducing Carboxylic Acids: LiAlH₄ vs NaBH₄',
    '還原羧酸的強還原劑選擇 (LiAlH₄ vs NaBH₄)',
    'Mild aqueous NaBH₄(aq) easily reduces propanoic acid directly into propan-1-ol!',
    '用溫和嘅水溶液 NaBH₄(aq) 就可以輕鬆將丙酸（羧酸）直接還原變返丙-1-醇！',
    'NaBH₄(aq) is too mild—it only reduces aldehydes and ketones! Reducing a carboxylic acid requires powerful LiAlH₄ dissolved in DRY ETHER, followed by dilute acid H⁺(aq)!',
    'NaBH₄(aq) 太溫和，只夠力還原醛同酮！要還原羧酸（或酯）必須出動強還原劑 LiAlH₄（必須溶於無水乙醚 dry ether），再加稀酸 H⁺(aq) 水解！',
    'Exam Keyword: Aldehyde/Ketone ➔ NaBH₄(aq) or LiAlH₄; Carboxylic acid ➔ ONLY LiAlH₄ in dry ether, then H⁺(aq)!',
    '審題字眼：還原醛／酮可用 NaBH₄(aq)；還原羧酸只准寫「1. LiAlH₄, dry ether  2. H⁺(aq)」！'
  ),
  defMisc(
    'M24',
    '11-BOSS-7HP',
    'Physical Properties of Enantiomers',
    '一對對映異構體的物理性質與旋光性',
    '7 HP Desperate Hex! A pair of chiral enantiomers have different boiling points, so simple fractional distillation separates them!',
    '半血陰招！一對手性對映異構體（enantiomers）沸點唔同，用普通分餾柱就可以將佢哋分開！',
    'Enantiomers have IDENTICAL boiling points, melting points, densities, and achiral solubilities! They only differ in rotating plane-polarized light in opposite directions (and chiral interactions)!',
    '一對對映異構體嘅沸點、熔點、密度等物理性質完全相同，分餾根本分唔開！佢哋只差在將平面偏振光向相反方向旋轉（及與手性試劑反應不同）！',
    'Exam Keyword: Enantiomers = same b.p./m.p./IR spectrum, opposite rotation of plane-polarized light!',
    '審題字眼：對映異構體＝物理性質（沸點／熔點）完全相同，只係旋轉平面偏振光嘅方向相反！'
  ),
  defMisc(
    'M25',
    '12-BOSS',
    'Period 3 Melting Points: S₈ vs P₄',
    '第三週期非金屬熔點比較：硫 S₈ vs 磷 P₄',
    'Across Period 3 non-metals, phosphorus comes before sulphur so P₄ melts at a higher temperature than S₈!',
    '喺第三週期非金屬入面，磷排喺硫前面，所以白磷 P₄ 嘅熔點高過斜方硫 S₈！',
    'Compare molecular size! Sulphur exists as S₈ crown rings (128 e⁻) while white phosphorus is P₄ (60 e⁻). Larger S₈ molecules have stronger van der Waals’ forces, so m.p. order is S₈ > P₄ > Cl₂ > Ar!',
    '簡單分子要睇分子大小！硫係 S₈ 八原子分子，比白磷 P₄ 體積更大、電子更多，分子間范德華力更強，所以熔點次序係 S₈ > P₄ > Cl₂ > Ar！',
    'Exam Keyword: Period 3 m.p. peak = giant covalent Si; non-metals follow molecular size S₈ > P₄ > Cl₂ > Ar!',
    '審題字眼：第三週期熔點最高峰係巨型共價硅 Si；非金屬按分子大小排 S₈ > P₄ > Cl₂ > Ar！'
  ),
  defMisc(
    'M26',
    '12-BOSS-7HP',
    'Amphoteric Al₂O₃(s) Water Solubility Trap',
    '兩性氧化物 Al₂O₃(s) 不溶於水陷阱',
    '7 HP Desperate Hex! Because aluminium oxide Al₂O₃(s) is amphoteric, dissolving it in water produces a neutral pH 7 solution!',
    '半血陰招！既然氧化鋁 Al₂O₃(s) 係兩性氧化物，將佢溶落水就會形成 pH 7 嘅中性溶液！',
    'Al₂O₃(s) is INSOLUBLE in water! "Amphoteric" means it reacts with BOTH acids (forming Al³⁺ salt) and strong alkalis (forming aluminate [Al(OH)₄]⁻)—not that it dissolves in pure water!',
    'Al₂O₃(s) 根本唔溶於水！「兩性（amphoteric）」係指佢既能與酸反應，又能與熱強鹼反應生成鹽和水，絕對唔係溶於水變中性！',
    'Exam Keyword: Na₂O & MgO (slightly) react with water; Al₂O₃ & SiO₂ are INSOLUBLE in water!',
    '審題字眼：第三週期入面 Al₂O₃ 同 SiO₂ 都「不溶於水」，加落純水唔會改變水嘅 pH！'
  ),
  defMisc(
    'M27',
    '13-BOSS',
    'Haber Process Compromise Temperature [E1]',
    '哈伯法合成氨的折衷溫度 [選修 E1]',
    'Since N₂(g) + 3H₂(g) ⇌ 2NH₃(g) is exothermic, industrial plants run the Haber process at 25 °C for maximum profit!',
    '既然哈伯法合成氨係放熱反應，低溫有利高產率，工業廠房用室溫 25 °C 生產就最賺錢啦！',
    'At 25 °C the reaction rate is virtually zero and the Fe catalyst isn’t activated! Industry uses a COMPROMISE TEMPERATURE of 400–450 °C (at ~200 atm) to achieve an economical daily production rate!',
    '25 °C 下斷 N≡N 鍵速率慢到近乎零，鐵催化劑亦未發揮效能！工業採用 400–450 °C「折衷溫度」（配 200 atm 及鐵催化劑）兼顧反應速率與合理產率！',
    'Exam Keyword: Always state BOTH sides for compromise temperature—"High enough for fast rate, not too high to keep reasonable yield"!',
    '審題字眼：答折衷溫度必寫雙向原因——「溫度夠高以維持合理反應速率，但不過高以免平衡過度左移降低產率」！'
  ),
  defMisc(
    'M28',
    '13-BOSS-7HP',
    'Percentage Yield vs Atom Economy [E1]',
    '實驗百分產率 vs 原子經濟 [選修 E1]',
    '7 HP Desperate Hex! My chemical factory engineered a 100% experimental percentage yield, which automatically gives us 100% atom economy!',
    '半血陰招！我間化工廠將實驗百分產率（% yield）改良到 100%，咁原子經濟（atom economy）就自動變成 100% 啦！',
    'Completely independent concepts! Atom economy is calculated solely from the balanced equation (molar mass of desired product ÷ total molar mass of all products). Any by-product keeps atom economy < 100% even at 100% yield!',
    '兩個概念完全獨立！原子經濟只睇平衡化學方程式有無副產物（目標產物式量 ÷ 所有產物總式量）；只要有副產物，就算實測產率 100%，原子經濟依然低過 100%！',
    'Exam Keyword: Only addition / combination reactions with ZERO by-products have 100% atom economy!',
    '審題字眼：只有「零副產物」嘅加成或化合反應先有 100% 原子經濟，同實驗操作產率高低無關！'
  ),
  defMisc(
    'M29',
    '14-BOSS',
    'IR Spectrum ~1700 cm⁻¹ Carbonyl Peak Trap [E3]',
    '紅外光譜 ~1700 cm⁻¹ 羰基吸收峰陷阱 [選修 E3]',
    'An unknown liquid shows a strong IR peak around 1715 cm⁻¹—that alone proves 100% it is an aldehyde or a ketone!',
    '未知液體喺紅外光譜 ~1715 cm⁻¹ 出現強吸收峰——單憑呢點就 100% 鐵證佢一定係醛或者酮！',
    'Not so fast! Carboxylic acids and esters ALSO have C=O bonds absorbing near 1680–1750 cm⁻¹! You must check for broad O–H (2500–3300 cm⁻¹) and confirm with 2,4-DNP / NaHCO₃ chemical tests!',
    '咪住先！羧酸同酯一樣有 C=O 雙鍵喺 1680–1750 cm⁻¹ 強烈吸收！必須同時檢查 2500–3300 cm⁻¹ 有無闊 O–H 峰，並配合 2,4-DNP 或 NaHCO₃ 化學測試先分得清！',
    'Exam Keyword: IR ~1700 cm⁻¹ only proves "presence of C=O group" (aldehyde, ketone, carboxylic acid, or ester)!',
    '審題字眼：IR ~1700 cm⁻¹ 只證明「含有 C=O 羰基」，必須結合 O–H 峰及 2,4-DNP 測試先能鎖定醛／酮！'
  ),
  defMisc(
    'M30',
    '14-BOSS-7HP',
    'Mohr’s Method Titration pH Requirement [E3]',
    '莫爾法 (Mohr’s Method) 滴定酸鹼度限制 [選修 E3]',
    '7 HP Ultimate Final Hex! Mohr’s titration of Cl⁻(aq) with AgNO₃(aq) and K₂CrO₄ indicator works perfectly even in strongly acidic HNO₃ solution!',
    '終極半血殺招！莫爾法用 AgNO₃(aq) 配 K₂CrO₄ 指示劑滴定 Cl⁻(aq)，就算喺強酸性溶液入面做都一樣準確出終點！',
    'Final Hex SHATTERED! Mohr’s method MUST run at pH 6.5–9! In strong acid, CrO₄²⁻ converts into Cr₂O₇²⁻ (2CrO₄²⁻ + 2H⁺ ⇌ Cr₂O₇²⁻ + H₂O), lowering [CrO₄²⁻] so brick-red Ag₂CrO₄(s) fails to precipitate on time! (And in strong alkali, Ag₂O precipitates!)',
    '終極殺招破滅！莫爾法必須喺近中性／微鹼性（pH 6.5–9）進行！強酸環境下 CrO₄²⁻ 會轉化為 Cr₂O₇²⁻，令 [CrO₄²⁻] 太低無法準時生成磚紅色 Ag₂CrO₄(s) 沉澱！（過鹼則會出 Ag₂O 沉澱！）',
    'Exam Keyword: Mohr’s method pH window = 6.5–9 (too acidic ➔ CrO₄²⁻ turns into Cr₂O₇²⁻; too alkaline ➔ Ag⁺ forms AgOH/Ag₂O)!',
    '審題字眼：莫爾法黃金 pH＝6.5–9（太酸 ➔ CrO₄²⁻ 變 Cr₂O₇²⁻ 遲出終點；太鹼 ➔ Ag⁺ 生成 Ag₂O 沉澱）！'
  ),

  // ---------------- 44 SUB-STAGE SMALL BOSSES (S01 - S44) ----------------
  defMisc(
    'S01', '1-1',
    'Fractional Distillation of Liquid Air Order', '液態空氣分餾沸點次序',
    'Oxygen O₂ (−183 °C) boils off FIRST at the top of the fractionating column during fractional distillation of liquid air!',
    '液態空氣分餾嗰陣，氧氣 O₂（−183 °C）會最先喺分餾柱頂部汽化收集！',
    'Check the negative sign! −196 °C is LOWER than −183 °C, so Nitrogen N₂(g) (−196 °C) has the lowest boiling point and boils off FIRST at the top!',
    '睇清楚負數大小呀！−196 °C 低過 −183 °C，所以氮氣 N₂(g)（沸點 −196 °C）沸點最低，最先由分餾柱頂部收集！',
    'Exam Tip: More negative = lower b.p.! N₂ (−196 °C) boils first, Ar (−186 °C) second, O₂ (−183 °C) last.',
    '審題貼士：負數越大沸點越低！N₂（−196 °C）最先出，跟住 Ar（−186 °C），O₂（−183 °C）留喺底部最後出。'
  ),
  defMisc(
    'S02', '1-2',
    'Role of Excess Dilute HNO₃ in Silver Nitrate Test', '硝酸銀測試中加過量稀硝酸的作用',
    'Adding AgNO₃(aq) alone without any acid is enough to prove Cl⁻(aq) ions are in seawater!',
    '驗海水有無 Cl⁻(aq)，淨係滴幾滴 AgNO₃(aq) 見到白色沉澱就夠晒數，唔使加酸！',
    'You MUST acidify with excess dilute HNO₃(aq)! Otherwise carbonate CO₃²⁻(aq) or sulphite SO₃²⁻(aq) ions also form white precipitates (Ag₂CO₃ / Ag₂SO₃) and give a false positive!',
    '一定要加過量稀硝酸 HNO₃(aq)！否則溶液中若有 CO₃²⁻(aq) 或 SO₃²⁻(aq) 一樣會出白色沉澱造成假陽性，而且千祈唔好用 HCl 或 H₂SO₄ 酸化！',
    'Exam Tip: Always write "acidified silver nitrate solution" or "dilute HNO₃(aq) followed by AgNO₃(aq)"!',
    '審題貼士：標準寫法必落「酸化硝酸銀溶液（先加過量稀 HNO₃ 再加 AgNO₃）」，以排除碳酸根等干擾離子！'
  ),
  defMisc(
    'S03', '1-3',
    'Flame Test Colours of Metal Cations', '金屬陽離子焰色試驗顏色',
    'Calcium compounds burn with a bright golden-yellow flame in the flame test!',
    '鈣化合物喺焰色試驗入面會燒出耀眼嘅金黃色火焰！',
    'Golden-yellow belongs to Sodium (Na⁺)! Calcium (Ca²⁺) gives a BRICK-RED flame, Potassium (K⁺) gives lilac, and Copper (Cu²⁺) gives bluish-green!',
    '金黃色係鈉離子（Na⁺）先啱！鈣（Ca²⁺）係磚紅色（brick-red）、鉀（K⁺）係淡紫色（lilac）、銅（Cu²⁺）係藍綠色！',
    'Exam Tip: Clean platinum wire with concentrated HCl(aq) so volatile metal chlorides form!',
    '審題貼士：鉑絲必須先蘸「濃鹽酸 conc. HCl(aq)」燒淨，再沾樣本轉化為易揮發氯化物！'
  ),
  defMisc(
    'S04', '2-1',
    'Chemical vs Physical Properties of Isotopes', '同位素的化學性質與物理性質',
    '³⁵Cl and ³⁷Cl have different mass numbers, so they undergo different chemical reactions!',
    '³⁵Cl 同 ³⁷Cl 質量數唔同，所以佢哋嘅化學性質同化學反應都唔同！',
    'Isotopes of an element have the EXACT SAME electronic arrangement (2,8,7), so their chemical properties are identical—only physical properties like density/diffusion rate differ slightly!',
    '同一元素嘅同位素擁有完全相同嘅電子排佈（最外層電子數一樣），因此「化學性質完全相同」，只係密度、擴散速率等物理性質略有差異！',
    'Exam Tip: Isotopes = SAME chemical properties, slightly DIFFERENT physical properties!',
    '審題貼士：同位素鐵律＝「化學性質完全相同，物理性質略有不同」！'
  ),
  defMisc(
    'S05', '2-2',
    'Reactivity Trends Down Group I vs Group VII', '第 I 族與第 VII 族向下活性趨勢比較',
    'Since atomic radius increases down any group, chemical reactivity increases down BOTH Group I and Group VII!',
    '既然原子半徑向下遞增，第 I 族同第 VII 族嘅化學活性都一齊向下遞增！',
    'Opposite trends! Reactivity INCREASES down Group I (easier to lose outermost e⁻), whereas reactivity DECREASES down Group VII (harder to attract an incoming e⁻)!',
    '兩族趨勢剛好相反！第 I 族向下越易失去最外層電子，活性向下「遞增」；第 VII 族向下越難吸引外來電子，活性向下「遞減」！',
    'Exam Tip: Group I reactivity: K > Na > Li; Group VII reactivity: F₂ > Cl₂ > Br₂ > I₂!',
    '審題貼士：第 I 族向下越活潑（K > Na > Li）；第 VII 族鹵素向上越活潑（Cl₂ > Br₂ > I₂）！'
  ),
  defMisc(
    'S06', '2-3',
    'Giant Ionic Lattice vs Discrete Molecules', '巨型離子晶格 vs 獨立分子',
    'Table salt consists of individual "NaCl molecules" floating around in pairs!',
    '食鹽固體入面係由一粒粒獨立配對好嘅「NaCl 分子」組成！',
    'There is NO such thing as an NaCl molecule! NaCl forms a continuous 3D giant ionic lattice where each Na⁺ is surrounded octahedrally by 6 Cl⁻ ions and vice versa!',
    '世上絕無「NaCl 分子」！氯化鈉係連續延伸嘅三維巨型離子晶格（每個 Na⁺ 被 6 個 Cl⁻ 包圍），NaCl 只係顯示最簡離子比例嘅實驗式！',
    'Exam Tip: Formula unit / empirical formula for ionic compounds—never say "molecule"!',
    '審題貼士：離子化合物只稱化學式單位／實驗式（empirical formula），見到 molecule 即刻剔走！'
  ),
  defMisc(
    'S07', '2-4',
    'Equivalence of Dative & Normal Covalent Bonds in NH₄⁺', 'NH₄⁺ 內配位共價鍵與普通共價鍵等同性',
    'In an ammonium ion NH₄⁺, the dative covalent bond is longer and weaker than the three ordinary N–H bonds!',
    '喺銨離子 NH₄⁺ 入面，配位共價鍵嗰條 N→H 比其餘三條普通 N–H 共價鍵更長同更弱！',
    'Once formed, a dative covalent bond is 100% INDISTINGUISHABLE in bond length and bond strength from the other three N–H covalent bonds in tetrahedral NH₄⁺!',
    '配位共價鍵一旦形成，同其餘三條普通 N–H 共價鍵嘅鍵長與鍵能就 100% 完全相同、無法區分！',
    'Exam Tip: NH₄Cl(s) contains THREE bond types at once—ionic, normal covalent, and dative covalent!',
    '審題貼士：固態 NH₄Cl(s) 同時齊集「離子鍵、普通共價鍵、配位共價鍵」三種化學鍵！'
  ),
  defMisc(
    'S08', '2-5',
    'Sublimation of Iodine I₂(s) Forces Overcome', '固態碘 I₂(s) 昇華時克服的引力',
    'Heating purple-black iodine crystals I₂(s) breaks the I–I covalent bonds to form purple vapour!',
    '加熱紫黑色碘晶體 I₂(s) 昇華變紫色蒸氣時，斷裂咗分子入面嘅 I–I 共價鍵！',
    'Sublimation is a physical change! Heating I₂(s) only overcomes WEAK VAN DER WAALS’ FORCES between I₂ molecules—the strong I–I covalent bonds stay intact inside I₂(g)!',
    '昇華只係物理相變！加熱 I₂(s) 只係克服 I₂ 分子之間微弱嘅「范德華力（van der Waals’ forces）」，分子內嘅 I–I 共價鍵完好無缺！',
    'Exam Tip: Simple molecular phase changes = overcome intermolecular forces ONLY, never covalent bonds!',
    '審題貼士：簡單分子物質熔化、沸騰或昇華，永遠只克服「分子間引力」，絕不斷共價鍵！'
  ),
  defMisc(
    'S09', '3-1',
    'Extraction Method vs Metal Reactivity', '金屬活性序與提取方法配對',
    'Aluminium oxide Al₂O₃(s) can be smelted into aluminium metal by heating with carbon coke in a blast furnace!',
    '氧化鋁 Al₂O₃(s) 可以好似鐵礦石咁，加碳焦炭放入高爐強熱還原出金屬鋁！',
    'Aluminium is far too reactive for carbon reduction! Metals from K to Al MUST be extracted by ELECTROLYSIS of their molten ores (molten Al₂O₃ dissolved in cryolite)!',
    '鋁活性太高，碳根本搶唔走佢啲氧！由 K 到 Al 嘅活潑金屬必須用「電解熔融礦石」（熔於冰晶石嘅熔融 Al₂O₃）提取！',
    'Exam Tip: Ag/Hg = heat alone; Zn to Cu = heat with C / CO; K to Al = electrolysis of molten ore!',
    '審題貼士：Ag/Hg 直接加熱；Zn 至 Cu 用碳還原；K 至 Al 必須電解熔融礦石！'
  ),
  defMisc(
    'S10', '3-2',
    'Products of Metals Reacting with Steam vs Cold Water', '金屬與水蒸汽反應的產物陷阱',
    'Passing steam over red-hot magnesium or iron produces metal hydroxide and hydrogen gas!',
    '將水蒸汽通過熾熱嘅鎂帶或鐵粉，會生成金屬氫氧化物同氫氣！',
    'Cold water gives metal hydroxides (for K, Na, Ca), whereas STEAM reacting with Mg, Zn, or Fe produces the solid METAL OXIDE (MgO, ZnO, Fe₃O₄) plus H₂(g)!',
    '同冷水反應（K、Na、Ca）先出氫氧化物；Mg、Zn、Fe 同「水蒸汽（steam）」高溫反應只會生成「金屬氧化物」（MgO、ZnO、Fe₃O₄）加 H₂(g)！',
    'Exam Tip: Mg(s) + H₂O(g) ➔ MgO(s) + H₂(g); 3Fe(s) + 4H₂O(g) ➔ Fe₃O₄(s) + 4H₂(g)!',
    '審題貼士：睇清楚係 H₂O(l) 冷水定 H₂O(g) 水蒸汽——水蒸汽反應一律寫金屬氧化物（如 MgO、Fe₃O₄）！'
  ),
  defMisc(
    'S11', '3-3',
    'Ferroxyl Rust Indicator Blue vs Pink Colours', '鐵鏽指示劑藍色與粉紅色位置成因',
    'In ferroxyl rust indicator gel, Fe²⁺(aq) ions turn the rusting nail tip bright pink!',
    '喺鐵鏽指示劑凝膠入面，生鏽鐵釘尖釋出嘅 Fe²⁺(aq) 離子會令指示劑變粉紅色！',
    'Swapped colours! Fe²⁺(aq) reacts with hexacyanoferrate(III) K₃[Fe(CN)₆] to turn BLUE at rusting anodic sites, while OH⁻(aq) turns phenolphthalein PINK at non-rusting cathodic sites!',
    '顏色調轉晒！生鏽陽極位釋出嘅 Fe²⁺(aq) 會令 K₃[Fe(CN)₆] 變「藍色」；而陰極位氧同水還原產生嘅 OH⁻(aq) 先會令酚酞變「粉紅色」！',
    'Exam Tip: Blue = Fe²⁺(aq) (rusting anode, e.g. sharp tip/bent part); Pink = OH⁻(aq) (cathode)!',
    '審題貼士：藍色＝Fe²⁺（正在生鏽嘅釘尖／彎曲位）；粉紅色＝OH⁻（受保護嘅陰極位）！'
  ),
  defMisc(
    'S12', '4-1',
    'Acid Strength (Basicity/Ionisation) vs Concentration', '酸的強弱（電離程度）與濃稀分別',
    '10 M ethanoic acid is super concentrated, so it is a strong acid, whereas 0.001 M HCl(aq) is a weak acid!',
    '10 M 乙酸超濃所以係強酸，而 0.001 M 鹽酸好稀所以係弱酸！',
    'Strength ≠ Concentration! Strength measures the EXTENT OF IONISATION in water: 0.001 M HCl is a dilute STRONG acid (100% ionised), while 10 M CH₃COOH is a concentrated WEAK acid!',
    '強弱 ≠ 濃稀！「強弱」只睇水中電離程度（extent of ionisation）：0.001 M HCl 係稀強酸（完全電離），10 M CH₃COOH 依然係濃弱酸（部分電離）！',
    'Exam Tip: 0.1 M HCl (pH 1.0) actually has a LOWER pH than 1.0 M CH₃COOH (pH ~2.4)!',
    '審題貼士：0.1 M 強酸 HCl（pH 1）嘅 pH 甚至低過更濃嘅 1.0 M 弱酸 CH₃COOH！'
  ),
  defMisc(
    'S13', '4-2',
    'Drying Agents for Ammonia Gas NH₃(g)', '乾燥氨氣 NH₃(g) 的乾燥劑選擇',
    'Concentrated sulphuric acid H₂SO₄(l) (or anhydrous CaCl₂) is perfect for drying moist ammonia gas NH₃(g)!',
    '濃硫酸 H₂SO₄(l)（或者無水氯化鈣 CaCl₂）吸水性超強，攞嚟乾燥濕氨氣 NH₃(g) 就最啱！',
    'Alkaline NH₃(g) reacts directly with acidic conc. H₂SO₄ to form (NH₄)₂SO₄ (and forms complex CaCl₂·8NH₃ with CaCl₂)! Dry NH₃(g) ONLY with calcium oxide CaO(s)!',
    '鹼性嘅 NH₃(g) 會同濃硫酸直接中和變硫酸銨（亦會同無水 CaCl₂ 反應被吸走）！乾燥氨氣只准用鹼性乾燥劑「氧化鈣 CaO(s)」！',
    'Exam Tip: NH₃(g) = dry with CaO(s) + collect by upward delivery (less dense than air & very soluble in water)!',
    '審題貼士：氨氣 NH₃ 黃金組合＝「用氧化鈣 CaO(s) 乾燥 ＋ 向上排空氣法收集」（切勿排水法）！'
  ),
  defMisc(
    'S14', '4-3',
    'Rinsing Glassware Before Volumetric Titration', '容量滴定前各玻璃儀器的洗濯規矩',
    'Before titration, rinse the conical flask with the solution to be placed in it so water droplets don’t dilute it!',
    '做滴定之前，錐形瓶都要用即將裝入去嘅待測溶液洗一次，費事入面啲水珠溝稀咗佢！',
    'Fatal titration error! Rinsing the conical flask with analyte adds EXTRA moles of reactant! Pipette & burette = rinse with water then solution; Conical & volumetric flasks = distilled water ONLY!',
    '滴定大忌！用溶液洗錐形瓶會令瓶內多咗額外溶質摩耳數！移液管同滴定管先用水再用該溶液洗；「錐形瓶同容量瓶」只准用蒸餾水洗！',
    'Exam Tip: Leftover distilled water in a conical flask does NOT change the moles of pipetted solution!',
    '審題貼士：錐形瓶留有蒸餾水珠並唔會改變移液管移入嘅溶質摩耳數，所以對滴定體積零影響！'
  ),
  defMisc(
    'S15', '5-1',
    'Fractional Distillation vs Cracking of Petroleum', '石油分餾（物理）與裂解（化學）比較',
    'Catalytic cracking of heavy oil fractions is a physical separation process just like fractional distillation!',
    '重油餾分嘅催化裂解同石油分餾一樣，都只係按沸點分開物質嘅物理過程！',
    'Fractional distillation is physical (overcomes intermolecular forces), whereas CRACKING is a CHEMICAL reaction breaking strong C–C and C–H covalent bonds into smaller alkanes and alkenes!',
    '石油分餾係物理分離（只克服分子間引力）；但「裂解（cracking）」係化學分解反應，真正斷裂強 C–C 及 C–H 共價鍵生成較細烷烴同烯烴！',
    'Exam Tip: Cracking ALWAYS produces at least one unsaturated alkene (decolourizes Br₂)!',
    '審題貼士：裂解屬於化學變化，產物必定包含至少一種能令溴溶液即時褪色嘅不飽和烯烴！'
  ),
  defMisc(
    'S16', '5-2',
    'Gases Removed by Car Catalytic Converters', '汽車催化轉化器能處理與不能處理的氣體',
    'Installing a Pt/Rh catalytic converter on a car exhaust eliminates greenhouse CO₂(g) and acid-rain SO₂(g)!',
    '汽車死氣喉裝咗鉑／銠催化轉化器，就可以消除晒溫室氣體 CO₂(g) 同酸雨氣體 SO₂(g)！',
    'Catalytic converters convert toxic CO, NOₓ, and unburnt hydrocarbons into harmless N₂, H₂O, and CO₂! They actually PRODUCE CO₂(g) and do NOT remove SO₂(g) (use scrubbers/low-S fuel for SO₂)!',
    '催化轉化器係將 CO、NOₓ 及未燃燒碳氫化合物轉化為 N₂、H₂O 同 CO₂！佢反而會「產生 CO₂」，而且處理唔到 SO₂（SO₂ 要靠煙氣脫硫洗滌器）！',
    'Exam Tip: 2CO(g) + 2NO(g) ➔ 2CO₂(g) + N₂(g) over Pt/Rh honeycomb catalyst!',
    '審題貼士：必背方程式 2CO(g) + 2NO(g) ➔ 2CO₂(g) + N₂(g)，記住佢唔能夠減少 CO₂ 或 SO₂！'
  ),
  defMisc(
    'S17', '5-3',
    'Drawing Repeating Units of Addition Polymers', '繪畫加成聚合物重複單位的主鏈陷阱',
    'Since propene has 3 carbons, the repeating unit backbone of poly(propene) is a 3-carbon chain –CH₂–CH₂–CH₂–!',
    '既然丙烯有 3 粒碳，聚丙烯嘅重複單位主鏈當然係三粒碳排成一排 –CH₂–CH₂–CH₂– 啦！',
    'Opening a C=C double bond ALWAYS creates a 2-CARBON backbone inside the brackets! Propene CH₂=CHCH₃ polymerises with –CH₃ hanging as a side branch: –[CH₂–CH(CH₃)]–!',
    '打開 C=C 雙鍵永遠只會喺括號內形成「2 粒碳主鏈」！丙烯 CH₂=CHCH₃ 嘅甲基 –CH₃ 必須畫做側鏈掛喺上面：–[CH₂–CH(CH₃)]–！',
    'Exam Tip: Put the 2 C=C carbons horizontally in the main chain, and hang all other groups vertically!',
    '審題貼士：畫加成聚合物秘訣——先將 C=C 嗰兩粒碳打橫畫做主鏈，其餘基團一律打直掛上下！'
  ),
  defMisc(
    'S18', '6-1',
    '3D Molecular Shape of BF₃ vs NH₃', 'BF₃（非八隅體平面三角形）與 NH₃ 形狀比較',
    'BF₃ and NH₃ both have the formula XY₃, so both molecules have a trigonal pyramidal shape!',
    'BF₃ 同 NH₃ 化學式都係一拖三 XY₃，所以兩者立體形狀都係三角錐體形！',
    'Count central lone pairs! Boron in BF₃ has only 6 outermost electrons (3 bond pairs, 0 lone pairs) ➔ TRIGONAL PLANAR (non-polar), whereas N in NH₃ has 1 lone pair ➔ trigonal pyramidal (polar)!',
    '要數中心原子有無孤電子對！BF₃ 嘅硼最外層得 6 粒電子（0 對孤電子對）➔ 平面三角形（非極性）；NH₃ 嘅氮有 1 對孤電子對壓落去 ➔ 三角錐體形（極性）！',
    'Exam Tip: Non-octet alert: BF₃ (6 e⁻, trigonal planar), PCl₅ (10 e⁻, trigonal bipyramidal), SF₆ (12 e⁻, octahedral)!',
    '審題貼士：三大非八隅體形狀必背——BF₃ 平面三角形、PCl₅ 三角雙錐體、SF₆ 八面體！'
  ),
  defMisc(
    'S19', '6-2',
    'Why Ice Has Lower Density Than Liquid Water', '冰的密度低於液態水的微觀原因',
    'Ice floats on liquid water because individual H₂O molecules puff up and expand in size when frozen!',
    '冰浮喺水面係因為結冰嗰陣每一粒 H₂O 分子自己發脹變大粒咗！',
    'Atoms and molecules NEVER puff up! In ice, each H₂O forms 4 tetrahedral intermolecular hydrogen bonds, locking molecules into an OPEN CAGE-LIKE STRUCTURE with lots of empty space!',
    '分子本身大細絕對唔會變！結冰時每個 H₂O 分子形成四面體排列嘅分子間氫鍵，撐開成「開放式籠狀結構（open structure）」，分子間空隙變大令密度降低！',
    'Exam Keyword: Must write "open structure" held by "tetrahedral hydrogen bonds" -> larger volume for same mass!',
    '審題字眼：標準得分詞——四面體氫鍵形成「開放式結構（open structure）」，令同質量體積更大、密度更低！'
  ),
  defMisc(
    'S20', '6-3',
    'Structure & Conductivity of Fullerene C₆₀', '碳六十 C₆₀ 的簡單分子結構與導電性',
    'Like diamond and graphite, buckminsterfullerene C₆₀ is a giant covalent network that melts above 3500 °C!',
    '碳六十 C₆₀ 同金剛石、石墨一樣屬於巨型共價結構，熔點超過 3500 °C 兼且完全唔溶於任何溶劑！',
    'C₆₀ is the exception among carbon allotropes—it has a SIMPLE MOLECULAR structure! Weak van der Waals’ forces act between discrete C₆₀ molecules, so it dissolves in organic solvents and does NOT conduct electricity!',
    'C₆₀ 係碳同素異形體入面嘅特例——佢屬於「簡單分子結構」！獨立 C₆₀ 分子之間只有范德華力，可溶於有機溶劑，而且純固態 C₆₀ 唔導電！',
    'Exam Tip: Diamond & Graphite = Giant covalent; C₆₀ = Simple molecular (soluble in toluene/benzene)!',
    '審題貼士：金剛石與石墨＝巨型共價結構；C₆₀＝簡單分子結構（可溶於甲基苯等非水溶劑）！'
  ),
  defMisc(
    'S21', '7-1',
    'Anode & Cathode Polarity: Chemical vs Electrolytic Cell', '原電池與電解池的陰陽極正負號陷阱',
    'Easy rule: the ANODE is always the positive (+) electrode in every single cell!',
    '最易記啦：無論係化學電池定電解池，「陽極（anode）」永遠都係正極 (+)！',
    'Never memorise anode by (+)/(−)! Define by reaction: OXIDATION always occurs at the ANODE (An Ox), and REDUCTION at the CATHODE (Red Cat). Thus anode is (−) in a chemical cell, and (+) in an electrolytic cell!',
    '千祈唔好用正負號死背陰陽極！永遠按反應定義：「發生氧化必為陽極（Anode），發生還原必為陰極（Cathode）」——所以原電池陽極係負極 (−)，電解池陽極先係正極 (+)！',
    'Exam Tip: Mnemonic "AN OX & RED CAT" works 100% of the time in both cell types!',
    '審題貼士：萬能口訣「AN OX（陽極必氧化）、RED CAT（陰極必還原）」，原電池同電解池通殺！'
  ),
  defMisc(
    'S22', '7-2',
    'Copper + Dilute Nitric Acid Oxidizing Reaction', '稀硝酸與銅反應（氧化性酸陷阱）',
    'Copper is below hydrogen in the reactivity series, so copper does not react with dilute HNO₃(aq) at all!',
    '銅喺活性序排低過氫，唔同稀鹽酸反應，所以銅加落稀硝酸 dilute HNO₃(aq) 都一樣完全冇反應！',
    'Trap! Even DILUTE HNO₃(aq) is an OXIDIZING AGENT! It oxidizes Cu(s) into blue Cu²⁺(aq) while NO₃⁻ reduces to colourless NO(g) (which turns brown NO₂(g) upon meeting air at the test-tube mouth)!',
    '大陷阱！就算係「稀硝酸 dilute HNO₃(aq）」依然具有強氧化性！佢會將銅氧化成藍色 Cu²⁺(aq)，並釋出無色 NO(g)（喺試管口遇空氣即變啡色 NO₂）！',
    'Exam Tip: Cu + dil. HCl / dil. H₂SO₄ = no reaction; Cu + dil. HNO₃ = colourless NO(g); Cu + conc. HNO₃ = brown NO₂(g)!',
    '審題貼士：銅＋稀 HCl／稀 H₂SO₄＝無反應；銅＋稀 HNO₃＝出無色 NO(g)；銅＋濃 HNO₃＝直接出啡色 NO₂(g)！'
  ),
  defMisc(
    'S23', '7-3',
    'Electrolysis of CuSO₄(aq) Using Active Copper Electrodes', '用活性銅電極電解硫酸銅溶液的顏色變化',
    'Electrolysing CuSO₄(aq) with copper electrodes discharges OH⁻ at the anode to give O₂(g) while the blue solution fades!',
    '用銅做陰陽兩極電解 CuSO₄(aq)，陽極會放氧氣 O₂(g)，而且藍色溶液會越變越淺色！',
    'Copper is an ACTIVE anode! Instead of OH⁻ discharging, the copper anode itself oxidizes (Cu(s) ➔ Cu²⁺(aq) + 2e⁻) at the exact rate Cu²⁺ deposits at the cathode—so [Cu²⁺(aq)] and the blue colour stay CONSTANT!',
    '銅屬於活性電極！銅陽極自己會優先氧化溶解（Cu ➔ Cu²⁺ + 2e⁻），補充速率剛好等於陰極析出銅嘅速率，因此 [Cu²⁺(aq)] 同溶液藍色深淺保持不變！',
    'Exam Tip: Carbon electrodes in CuSO₄(aq) = blue fades & pH drops; Copper electrodes = blue colour & [Cu²⁺] stay constant!',
    '審題貼士：碳電極電解 CuSO₄＝藍色變淺兼變酸；銅電極電解 CuSO₄＝陽極變薄、陰極變厚、藍色濃度不變！'
  ),
  defMisc(
    'S24', '8-1',
    'Standard State of Water in ΔH°c Definitions', '標準燃燒焓變定義中水的標準物態',
    'The standard enthalpy change of combustion of H₂(g) corresponds to H₂(g) + ½O₂(g) ➔ H₂O(g) steam!',
    '氫氣標準燃燒焓變 ΔH°c 嘅方程式係生成水蒸汽 H₂O(g)！',
    'Standard conditions mean 298 K (25 °C) and 1 atm! At 25 °C and 1 atm, the standard state of water MUST be LIQUID H₂O(l), never gaseous steam H₂O(g)!',
    '標準條件係 298 K（25 °C）同 1 atm！喺呢個溫壓下，水嘅標準狀態必定係「液態 H₂O(l）」，寫 H₂O(g) 即刻錯！',
    'Exam Tip: Also check stoichiometric coefficient = 1 mol of substance burnt (for ΔH°c) or 1 mol formed (for ΔH°f)!',
    '審題貼士：檢查標準焓變方程式兩大死穴——(1) 水必寫 H₂O(l)；(2) 被燃燒物（ΔH°c）或生成物（ΔH°f）係數必為 1！'
  ),
  defMisc(
    'S25', '8-2',
    'Mass m in Q = mcΔT Solution Calorimetry', '量熱公式 Q = mcΔT 中質量 m 的真正意義',
    'When 0.50 g of Zn powder reacts in 100 cm³ of CuSO₄(aq), plug m = 0.50 g into Q = mcΔT!',
    '將 0.50 g 鋅粉加落 100 cm³ CuSO₄(aq) 測溫升計熱能嗰陣，Q = mcΔT 入面個 m 要代入 0.50 g！',
    'Trap! The thermometer measures the temperature rise of the AQUEOUS SOLUTION! So m in Q = mcΔT is the mass of solution (~100 g), whereas 0.50 g Zn is only used to calculate moles n for ΔH = −Q/n!',
    '超常犯計算錯誤！溫度計量度緊成杯「水溶液」吸熱升溫，所以 Q = mcΔT 個 m 必須代入溶液總質量（100 g）；0.50 g 鋅粉只係用嚟計摩耳數 n（ΔH = −Q/n）！',
    'Exam Tip: Q = m(solution) × c × ΔT (in J, divide by 1000 for kJ!), then ΔH = −Q / n(limiting reactant)!',
    '審題貼士：Q 用「溶液總質量 m」計（記得 ÷1000 轉 kJ），最後除以「限量反應物摩耳數 n」並加上正負號！'
  ),
  defMisc(
    'S26', '8-3',
    'Hess’s Law Pathway & Catalyst Independence', '赫斯定律焓變與反應途徑及催化劑無關',
    'Using a platinum catalyst lowers activation energy Ea, which also shrinks the overall ΔH of the reaction!',
    '加鉑催化劑降低咗活化能 Ea，所以整個反應嘅總焓變 ΔH 亦會跟住變細！',
    'By Hess’s Law, overall ΔH depends ONLY on the initial reactants and final products! Lowering the activation energy barrier lowers both forward and backward barriers equally, leaving ΔH 100% unchanged!',
    '根據赫斯定律，ΔH 只取決於起始反應物與最終生成物嘅焓值差！催化劑只係將中間座山（Ea）削低，起點同終點高度差（ΔH）100% 完全不變！',
    'Exam Tip: Catalyst changes Ea and rate ONLY—never ΔH, never equilibrium position, never Kc!',
    '審題貼士：催化劑「三不變」——不變總焓變 ΔH、不變平衡位置、不變平衡常數 Kc！'
  ),
  defMisc(
    'S27', '9-1',
    'Instantaneous Rate vs Average Rate on Graphs', '瞬間速率（切線斜率）與平均速率分別',
    'To find the instantaneous rate at t = 60 s, just divide the gas volume at 60 s by 60 s!',
    '想搵 t = 60 s 嗰一刻嘅瞬間反應速率，直接將 60 s 讀到嘅氣體體積除以 60 s 就得！',
    'Volume ÷ 60 s only gives the AVERAGE rate over the first 60 seconds! Instantaneous rate at t = 60 s MUST be found by drawing a TANGENT to the curve at t = 60 s and calculating its slope!',
    '體積 ÷ 60 s 計出嚟嘅只係頭 60 秒嘅「平均速率」！要搵 t = 60 s 嘅「瞬間速率（instantaneous rate）」，必須喺曲線上 60 s 位置畫切線（tangent）計斜率！',
    'Exam Tip: Initial rate = slope of tangent at t = 0; Horizontal flat line (slope = 0) = reaction has stopped!',
    '審題貼士：初始速率＝t = 0 切線斜率；曲線變水平（斜率＝0）代表限量反應物耗盡、反應完成！'
  ),
  defMisc(
    'S28', '9-2',
    'Molar Volume 24.0 dm³ at r.t.p. Liquid Water Trap', '常溫常壓 24.0 dm³ 氣體摩耳體積的水態陷阱',
    'At room temperature and pressure (r.t.p.), 1.0 mol of H₂O occupies 24.0 dm³ just like 1.0 mol of CO₂!',
    '喺常溫常壓（r.t.p.）下，1.0 mol 水 H₂O 同 1.0 mol CO₂ 一樣佔據 24.0 dm³ 體積！',
    '24.0 dm³ mol⁻¹ at r.t.p. applies strictly to GASES! At 25 °C and 1 atm, water H₂O(l) is a LIQUID (1.0 mol = 18.0 g ≈ 18.0 cm³, over a thousand times smaller than 24,000 cm³)!',
    '24.0 dm³ mol⁻¹ 只適用於「氣體」！喺常溫常壓下 H₂O(l) 係液體（1 mol 重 18 g，體積只得約 18 cm³，同 24,000 cm³ 差過千倍）！',
    'Exam Tip: Before multiplying by 24.0 dm³, always check state symbols (g) vs (l)/(s) at 25 °C!',
    '審題貼士：乘 24.0 dm³ 之前必睇物態符號——25 °C 下只有 (g) 氣體先可以用氣體摩耳體積！'
  ),
  defMisc(
    'S29', '9-3',
    'Crushing Solid Lumps into Powder: Rate vs Yield', '固體磨成粉末對初始速率與總產量的影響',
    'Grinding 2.0 g of marble lumps into fine powder in excess HCl(aq) produces a greater total volume of CO₂(g)!',
    '將 2.0 g 大理石塊磨碎成幼粉再加落過量稀鹽酸，最終收集到嘅 CO₂(g) 總體積會變多！',
    'Powdering increases total surface area of CaCO₃(s), raising collision frequency and speeding up INITIAL RATE—but since mass of limiting CaCO₃(s) is still 2.0 g, final CO₂(g) volume is unchanged!',
    '磨成粉末增大接觸表面面積，令有效碰撞頻率上升、初始速率加快；但限量反應物 CaCO₃ 依然係 2.0 g，所以最終 CO₂(g) 總體積不變！',
    'Exam Tip: Powder vs Lumps (same mass) = steeper start, finishes earlier, SAME final gas volume!',
    '審題貼士：同質量粉末 vs 塊狀＝起跑斜率更斜、更早到達平頂，但平頂高度（總體積）一模一樣！'
  ),
  defMisc(
    'S30', '10-1',
    'Adding Pure Solids to Heterogeneous Equilibrium', '向異相平衡系統加入純固體的影響',
    'In CaCO₃(s) ⇌ CaO(s) + CO₂(g) inside a closed vessel, dumping more solid CaCO₃(s) shifts equilibrium to the right!',
    '喺密閉容器進行 CaCO₃(s) ⇌ CaO(s) + CO₂(g) 平衡時，加多啲固態 CaCO₃(s) 會令平衡向右移出更多 CO₂！',
    'Pure solids have constant density/concentration and do NOT appear in the Kc expression (Kc = [CO₂(g)])! As long as some solid remains, adding more CaCO₃(s) causes ZERO shift in equilibrium!',
    '純固體嘅濃度視為常數，唔會寫入 Kc 表達式（呢條式 Kc = [CO₂(g)]）！只要容器內仍有固體存在，加幾多 CaCO₃(s) 都唔會令平衡位置移動！',
    'Exam Tip: Exclude pure solids (s) and pure liquid solvent H₂O(l) when writing aqueous/gaseous Kc expressions!',
    '審題貼士：寫 Kc 表達式記住剔走純固體 (s)（及稀水溶液中作為溶劑嘅純液態 H₂O(l)）！'
  ),
  defMisc(
    'S31', '10-2',
    'Reaction Quotient Qc > Kc Shift Direction', '反應商 Qc > Kc 時的淨反應方向',
    'When reaction quotient Qc is GREATER than Kc, the forward reaction speeds ahead to reach equilibrium!',
    '當計算出反應商 Qc 大過平衡常數 Kc（Qc > Kc）嗰陣，體系會向右進行淨正反應去達致平衡！',
    'Qc > Kc means the ratio of products to reactants is TOO HIGH compared to equilibrium! Therefore backward rate > forward rate, and equilibrium shifts LEFT (net backward reaction) until Qc drops to Kc!',
    'Qc > Kc 代表目前生成物比例過高！此時逆反應速率大於正反應速率，平衡必定「向左移」（進行淨逆反應）消耗生成物，直至 Qc 跌返落等於 Kc！',
    'Exam Tip: Qc < Kc ➔ shifts RIGHT (forward); Qc = Kc ➔ at equilibrium; Qc > Kc ➔ shifts LEFT (backward)!',
    '審題貼士：數線記憶法——Qc < Kc 向右追上 Kc；Qc > Kc 過咗龍要向左退返去 Kc！'
  ),
  defMisc(
    'S32', '10-3',
    'Lowering Temperature: Effect on Forward & Backward Rates', '降溫對放熱平衡正逆反應速率的影響',
    'For an exothermic forward reaction, cooling shifts equilibrium right because cooling INCREASES the forward rate!',
    '對於正反應放熱嘅平衡，降溫令平衡右移，係因為降溫會令正反應速率加快、逆反應速率減慢！',
    'Huge kinetic misconception! Lowering temperature decreases average kinetic energy, so BOTH forward and backward rates DECREASE! Equilibrium shifts to the exothermic side only because the endothermic rate drops MORE!',
    '極常錯概念！降低溫度會令粒子動能下降，「正反應同逆反應速率都會一齊減慢」！平衡移向放熱一方，只因為吸熱方向嘅速率跌得更多！',
    'Exam Tip: Heating ALWAYS increases BOTH Rf & Rb; Cooling ALWAYS decreases BOTH Rf & Rb!',
    '審題貼士：鐵律——升溫必令正逆速率「雙雙加快」；降溫必令正逆速率「雙雙減慢」，絕無一快一慢！'
  ),
  defMisc(
    'S33', '11-1',
    'Markovnikov’s Rule in Asymmetric Alkene Addition', '不對稱烯烴加成的馬科夫尼科夫規則',
    'Bubbling HBr(g) into propene CH₃CH=CH₂ produces 1-bromopropane CH₃CH₂CH₂Br as the major product!',
    '將 HBr(g) 通入丙烯 CH₃CH=CH₂，主要生成物（major product）係 1-溴丙烷 CH₃CH₂CH₂Br！',
    'Follow Markovnikov’s rule ("the rich get richer")! The H atom of HBr attaches primarily to the C=C carbon that ALREADY holds more H atoms (–CH₂), making 2-BROMOPROPANE CH₃CHBrCH₃ the major product!',
    '記住馬科夫尼科夫規則（「多氫者得氫」）！HBr 粒 H 會優先加去原本已經有較多 H 原子嘅雙鍵碳（末端 =CH₂）上，所以主要生成物係「2-溴丙烷 CH₃CHBrCH₃」！',
    'Exam Tip: Symmetrical reagents (Br₂, H₂) give 1 product; HX / H₂O with asymmetric alkene gives major (2-) & minor (1-) isomers!',
    '審題貼士：不對稱烯烴加 HX，H 加去多 H 嗰粒雙鍵碳，鹵素 X 掛落中間碳做 Major product！'
  ),
  defMisc(
    'S34', '11-2',
    'Primary Alcohol Oxidation: Reflux vs Immediate Distillation', '一級醇氧化：回流加熱 vs 即時蒸餾',
    'Heating propan-1-ol with excess acidified K₂Cr₂O₇(aq) under REFLUX isolates propanal!',
    '將丙-1-醇加過量酸化重鉻酸鉀溶液「回流加熱（reflux）」，最後可以收集到丙醛！',
    'Heating under REFLUX traps the volatile aldehyde so it oxidizes all the way to PROPANOIC ACID (carboxylic acid)! To isolate the aldehyde (propanal), you must DISTIL it off immediately as it forms!',
    '回流加熱（reflux）會將醛冷凝滴返落燒瓶徹底氧化成「丙酸（羧酸）」！想停喺「丙醛（aldehyde）」階段，必須用蒸餾裝置喺佢一生成時即時蒸餾出嚟！',
    'Exam Tip: 1° alcohol + Cr₂O₇²⁻/H⁺: Immediate distillation = Aldehyde; Excess oxidant + Reflux = Carboxylic acid!',
    '審題貼士：一級醇氧化分水嶺——「即時蒸餾（distil off）」得醛；「過量氧化劑＋回流加熱（reflux）」直上羧酸！'
  ),
  defMisc(
    'S35', '11-3',
    'Alkaline Hydrolysis of Esters Product Form', '酯在熱氫氧化鈉鹼性水解後的產物形態',
    'Heating ethyl ethanoate under reflux with NaOH(aq) directly yields free ethanoic acid CH₃COOH and ethanol!',
    '將乙酸乙酯加 NaOH(aq) 回流加熱鹼性水解，會直接生成游離乙酸 CH₃COOH 同乙醇！',
    'An acid cannot survive un-neutralised inside hot NaOH(aq)! Alkaline hydrolysis produces the CARBOXYLATE SALT (sodium ethanoate CH₃COO⁻Na⁺) plus ethanol—you must add excess dilute HCl/H₂SO₄ afterwards to liberate free CH₃COOH!',
    '喺強鹼 NaOH(aq) 環境入面點可能留得住游離酸？！鹼性水解直接生成嘅係「羧酸鹽（乙酸鈉 CH₃COO⁻Na⁺）」同乙醇；事後必須再加過量稀酸酸化先變返 CH₃COOH！',
    'Exam Tip: Acid hydrolysis = reversible (RCOOH + R’OH); Alkaline hydrolysis = irreversible (RCOO⁻Na⁺ + R’OH)!',
    '審題貼士：酸性水解可逆出游離酸；鹼性水解不可逆（皂化反應），直接產物必寫羧酸鹽 RCOO⁻Na⁺！'
  ),
  defMisc(
    'S36', '12-1',
    'Period 3 Melting Point Peak at Giant Covalent Silicon', '第三週期熔點最高峰（巨型共價硅 Si）',
    'Aluminium has 3 delocalized electrons per atom, so Al has the highest melting point across all Period 3 elements!',
    '鋁每個原子有 3 粒離域電子，金屬鍵超強，所以鋁 Al 係成個第三週期入面熔點最高嘅元素！',
    'Don’t forget SILICON (Si)! Silicon has a GIANT COVALENT network of strong 3D tetrahedral Si–Si covalent bonds, giving Si the highest melting point across Period 3 (Na < Mg < Al < Si >> S₈ > P₄ > Cl₂ > Ar)!',
    '唔好漏咗類金屬「硅（Si）」！硅擁有三維巨型共價結構，熔化要斷大量強 Si–Si 共價鍵，所以 Si 先係第三週期熔點最高峰（高過 Al），至於電導率最高峰先係 Al！',
    'Exam Tip: Period 3 highest ELECTRICAL CONDUCTIVITY = Al; Period 3 highest MELTING POINT = Si!',
    '審題貼士：第三週期兩大高峰勿撈亂——「導電性最高」係鋁 Al；「熔點最高」係巨型共價硅 Si！'
  ),
  defMisc(
    'S37', '12-2',
    'Acidic Oxide SiO₂(s) Insoluble in Water Trap', '酸性氧化物二氧化硅 SiO₂(s) 不溶於水陷阱',
    'Silicon dioxide SiO₂ is an acidic oxide, so stirring quartz sand into pure water lowers the pH below 7!',
    '二氧化硅 SiO₂ 屬於酸性氧化物，所以將石英砂倒落純水攪勻會令水變酸（pH < 7）！',
    'Giant covalent SiO₂(s) is completely INSOLUBLE in water, leaving water at pH 7! Its acidic nature is demonstrated by reacting with HOT CONCENTRATED ALKALIS (e.g. hot conc. NaOH) to form silicate salt and water!',
    '巨型共價結構嘅 SiO₂(s) 完全唔溶於水，加落水 pH 依然係 7！佢被歸類為酸性氧化物，係因為佢能與「熱濃強鹼（如熱濃 NaOH）」反應生成硅酸鹽（Na₂SiO₃）同水！',
    'Exam Tip: SiO₂(s) + 2NaOH(aq, hot conc.) ➔ Na₂SiO₃(aq) + H₂O(l)!',
    '審題貼士：SiO₂ 唔溶於水（pH 不變），只溶於熱濃強鹼生成硅酸鈉 Na₂SiO₃ 及水！'
  ),
  defMisc(
    'S38', '12-3',
    'Colourless d-Block Ions Sc³⁺(aq) and Zn²⁺(aq)', '無色過渡／d 區金屬離子 Sc³⁺ 與 Zn²⁺',
    'Every ion across the 3d row from Sc to Zn forms vibrantly coloured aqueous solutions!',
    '由鈧 Sc 到鋅 Zn 整排 3d 金屬離子溶喺水都一定帶有鮮艷顏色！',
    'Watch the two ends of the 3d block! Sc³⁺(aq) (empty 3d⁰) and Zn²⁺(aq) (full 3d¹⁰) are COLOURLESS in water and show NO variable oxidation states in compounds!',
    '睇實 3d 頭尾兩端特例！Sc³⁺(aq) 同 Zn²⁺(aq) 喺水溶液中都係「無色（colourless）」，而且喺化合物入面無可變氧化態！',
    'Exam Tip: Memorise key ion colours: Fe²⁺ pale green, Fe³⁺ yellow-brown, Cu²⁺ blue, Cr³⁺ green, Mn²⁺ very pale pink, Zn²⁺/Sc³⁺ colourless!',
    '審題貼士：必背無色陷阱 Zn²⁺ 及 Sc³⁺；有色常考 Fe²⁺ 淺綠、Fe³⁺ 黃啡、Cu²⁺ 藍、MnO₄⁻ 紫、Cr₂O₇²⁻ 橙！'
  ),
  defMisc(
    'S39', '13-1',
    'Reaction Orders vs Stoichiometric Coefficients [E1]', '反應級數必須由實驗數據求得 [選修 E1]',
    'For 2NO(g) + 2H₂(g) ➔ N₂(g) + 2H₂O(g), the rate equation is automatically Rate = k[NO]²[H₂]²!',
    '見到總方程式 2NO(g) + 2H₂(g) ➔ N₂(g) + 2H₂O(g)，即刻可以直接照抄係數寫速率方程 Rate = k[NO]²[H₂]²！',
    'NEVER copy equation coefficients as reaction orders! Multi-step reactions depend on the rate-determining step—orders m and n in Rate = k[A]ᵐ[B]ⁿ can ONLY be deduced from experimental initial-rate data! (Here it’s actually 1st order in H₂!)',
    '絕對唔可以直接照抄平衡方程式係數做反應級數！多步反應受決速步控制，Rate = k[A]ᵐ[B]ⁿ 入面嘅級數 m 同 n 只能由「實驗初始速率數據」推算！（例如呢條反應對 H₂ 其實係一級！）',
    'Exam Tip: Zero-order reactant = changing its concentration has ZERO effect on rate (omitted from rate law)!',
    '審題貼士：反應級數只能由實驗求得；若某反應物為零級（zero order），改變其濃度對初始速率完全無影響！'
  ),
  defMisc(
    'S40', '13-2',
    'Maxwell-Boltzmann Curve Shape at Higher Temperature [E1]', '升溫時麥克斯韋-波爾茲曼分佈曲線變化 [選修 E1]',
    'Heating a gas shifts the Maxwell-Boltzmann curve peak to the right, makes the peak TALLER, and shifts Ea left!',
    '將氣體升溫會令波爾茲曼能量分佈曲線個波峰向右移兼「變高」，同時將活化能 Ea 條線推向左邊！',
    'Total number of particles (area under curve) is CONSTANT! Therefore at higher T, as the curve spreads right, the peak MUST shift right and become LOWER (flatter)—and temperature NEVER changes Ea (only a catalyst shifts Ea left)!',
    '粒子總數（曲線下總面積）保持不變！所以升溫令曲線向右拉闊時，波峰必定「向右移兼且變矮（lower peak）」——而且升溫絕不改變 Ea 位置（只有加催化劑先會將 Ea 線左移）！',
    'Exam Tip: Higher T on Boltzmann graph = starts at (0,0), peak shifts RIGHT & LOWER, tail area ≥ Ea much larger, Ea line fixed!',
    '審題貼士：畫升溫波爾茲曼曲線口訣——「起點仍過原點、波峰右移兼變矮、總面積不變、Ea 線不動」！'
  ),
  defMisc(
    'S41', '13-3',
    'Ion-Exchange Membrane Selectivity in Chlor-Alkali Cell [E1]', '氯鹼工業離子交換膜只准陽離子通過 [選修 E1]',
    'In the membrane chlor-alkali cell, both Na⁺(aq) and Cl⁻(aq) pass freely through the membrane into the cathode chamber!',
    '喺氯鹼工業隔膜電解池入面，Na⁺(aq) 同 Cl⁻(aq) 都可以自由穿過塊膜去到陰極室！',
    'It is a CATION-EXCHANGE membrane! It selectively allows ONLY positive Na⁺(aq) ions to pass from anode to cathode while blocking negative Cl⁻(aq) and OH⁻(aq), yielding high-purity NaOH(aq) uncontaminated by NaCl!',
    '嗰塊係「陽離子交換膜（cation-exchange membrane）」！佢只准帶正電嘅 Na⁺(aq) 由陽極室穿過去陰極室，嚴密阻擋 Cl⁻(aq) 同 OH⁻(aq) 通過，確保製得高純度無鹽污染嘅 NaOH(aq) 並防止 Cl₂ 同 OH⁻ 副反應！',
    'Exam Tip: Green advantage over flowing mercury cell = avoids toxic mercury pollution & yields pure NaOH!',
    '審題貼士：離子交換膜法比流汞法更符合綠色化學——完全杜絕有毒水銀（Hg）洩漏污染！'
  ),
  defMisc(
    'S42', '14-1',
    '2,4-DNP vs Tollens’ Reagent for Aldehydes & Ketones [E3]', '2,4-DNP 與托倫斯試劑分辨醛和酮 [選修 E3]',
    'Forming a bright orange precipitate with 2,4-dinitrophenylhydrazine (2,4-DNP) proves an unknown is an aldehyde!',
    '未知有機物加入 2,4-二硝基苯肼（2,4-DNP）出橙黃色沉澱，就足以證明佢一定係醛（aldehyde）！',
    '2,4-DNP tests for the CARBONYL group—so BOTH aldehydes AND ketones give a yellow/orange precipitate! You must follow up with Tollens’ reagent (silver mirror) or warming with acidified K₂Cr₂O₇(aq) to confirm an aldehyde!',
    '2,4-DNP 係測試「羰基 C=O」——無論係醛定係酮都會出橙黃色沉澱！必須再用托倫斯試劑（Tollens’ reagent 出銀鏡）或溫熱酸化 K₂Cr₂O₇（橙變綠）先可以分辨出醛！',
    'Exam Tip: 2,4-DNP (+) = aldehyde OR ketone; Tollens’ silver mirror (+) = aldehyde ONLY!',
    '審題貼士：兩步鑑定法——先用 2,4-DNP 鎖定醛／酮，再用托倫斯試劑（銀鏡反應）一錘定音分出醛！'
  ),
  defMisc(
    'S43', '14-2',
    'Chromatography Pencil Baseline & Rf < 1 Rule [E3]', '色譜法鉛筆基線位置與 Rf 數值範圍 [選修 E3]',
    'Draw the TLC baseline in ballpoint pen ink submerged below the developing solvent, and Rf can be 1.35!',
    '做紙色譜或薄層色譜（TLC）時，用原子筆畫條基線浸落展開溶劑液面下面，計出嚟個 Rf 值可以等於 1.35！',
    'Triple chromatography blunder! (1) Baseline MUST be drawn in PENCIL (graphite won’t dissolve/run like ink); (2) Baseline MUST sit ABOVE the solvent level; (3) Rf = spot distance ÷ solvent front distance, so Rf is unitless and ALWAYS < 1!',
    '一犯犯三錯！(1) 基線必用「鉛筆」畫（墨水會溶開干擾）；(2) 基線必須高於溶劑液面（否則樣本直接溶落燒杯）；(3) Rf ＝斑點距離 ÷ 溶劑前沿距離，無單位且必定細過 1！',
    'Exam Tip: Rf has NO units (cm cancels cm) and always satisfies 0 ≤ Rf ≤ 1!',
    '審題貼士：計算比移值 Rf 記住「無單位（cm 約簡咗）」而且數值永遠介乎 0 至 1 之間！'
  ),
  defMisc(
    'S44', '14-3',
    'Mass Spectrometry Base Peak vs Molecular Ion Peak M⁺ [E3]', '質譜基峰 (Base Peak) 與分子離子峰 (M⁺) 分別 [選修 E3]',
    'In any mass spectrum, the tallest 100% peak (base peak) is always the molecular ion peak M⁺ giving molar mass!',
    '喺任何質譜圖入面，最高嗰條 100% 吸收峰（基峰 base peak）永遠都係代表相對分子質量嘅分子離子峰 M⁺！',
    'Careful! The BASE PEAK (100% relative intensity) is simply the MOST ABUNDANT / STABLE fragment ion (e.g. m/z = 43 CH₃CO⁺ in propanone), whereas the MOLECULAR ION PEAK M⁺ sits at the highest m/z value (excluding tiny M+1 ¹³C peak)!',
    '千祈咪撈亂！「基峰（base peak，相對強度 100%）」只代表最穩定、豐度最高嘅碎片離子（例如丙酮入面 m/z = 43 嘅 CH₃CO⁺）；而代表整粒分子式量嘅「分子離子峰 M⁺」係位於最右邊最高 m/z 值嗰條峰！',
    'Exam Tip: Common MS fragments: m/z 15 = CH₃⁺, 29 = C₂H₅⁺/CHO⁺, 43 = C₃H₇⁺/CH₃CO⁺, 57 = C₄H₉⁺/C₂H₅CO⁺, 77 = C₆H₅⁺, 91 = C₆H₅CH₂⁺!',
    '審題貼士：必背黃金質譜碎片 m/z——15 (CH₃⁺)、29 (C₂H₅⁺/CHO⁺)、43 (CH₃CO⁺/C₃H₇⁺)、57 (C₂H₅CO⁺)、77 (C₆H₅⁺)、91 (C₆H₅CH₂⁺)！'
  )
];

// Fast O(1) Lookup Map by Misconception ID ('M01'..'M30', 'S01'..'S44')
export const MISCONCEPTIONS_MAP = Object.fromEntries(
  MISCONCEPTIONS_LIST.map((item) => [item.id, item])
);

// ============================================================================
// DYNAMIC JRPG DIALOGUE BUILDERS FOR ALL 58 STAGES (PRE-BATTLE & 7-HP CUT-IN)
// ============================================================================
export const buildPreBattleDialogue = (world, stage) => {
  const misc = MISCONCEPTIONS_MAP[stage.miscId];
  if (!misc) return [];
  const enemyEn = stage.enemy?.en || 'Guardian';
  const enemyZh = stage.enemy?.zh || '守衛';

  return [
    {
      speaker: {
        en: `${stage.isBoss ? `👑 World ${world.id} Boss` : `⚔️ Stage ${stage.code} Minion`} • ${enemyEn}`,
        zh: `${stage.isBoss ? `👑 World ${world.id} 鎮守領主` : `⚔️ Stage ${stage.code} 守關小頭目`} • ${enemyZh}`
      },
      role: stage.isBoss ? 'boss' : 'minion',
      bossId: stage.isBoss ? stage.bossId : stage.minionId,
      isMinion: !stage.isBoss,
      miscRef: misc.id,
      badge: { en: `Misconception #${misc.id}: ${misc.topic.en}`, zh: `迷思 #${misc.id}：${misc.topic.zh}` },
      text: {
        en: `"${misc.taunt.en}"`,
        zh: `「${misc.taunt.zh}」`
      }
    },
    {
      speaker: { en: 'Howard Sir (Counter-Strike!)', zh: 'Howard Sir（破招反擊！）' },
      role: 'howard',
      miscRef: misc.id,
      text: {
        en: misc.rebuttal.en,
        zh: misc.rebuttal.zh
      }
    },
    {
      speaker: { en: 'Miss Katherine (5** Wording Tip)', zh: 'Miss Katherine（5** 審題錦囊）' },
      role: 'kat',
      miscRef: misc.id,
      text: {
        en: misc.katTip.en,
        zh: misc.katTip.zh
      }
    }
  ];
};

export const buildHalfHpDialogue = (world, stage) => {
  if (!stage?.isBoss || !stage.halfMiscId) return [];
  const misc = MISCONCEPTIONS_MAP[stage.halfMiscId];
  if (!misc) return [];
  const enemyEn = stage.enemy?.en || 'Boss';
  const enemyZh = stage.enemy?.zh || '領主';

  return [
    {
      speaker: {
        en: `😱 ${enemyEn} (7 / 15 HP Desperate Trap!)`,
        zh: `😱 ${enemyZh}（剩餘 7 / 15 HP 半血陰招！）`
      },
      role: 'boss',
      bossId: stage.bossId,
      miscRef: misc.id,
      badge: { en: `Half-HP Hex #${misc.id}: ${misc.topic.en}`, zh: `半血迷思咒 #${misc.id}：${misc.topic.zh}` },
      text: {
        en: `"${misc.taunt.en}"`,
        zh: `「${misc.taunt.zh}」`
      }
    },
    {
      speaker: { en: 'Howard Sir & Miss Katherine', zh: 'Howard Sir & Miss Katherine' },
      role: 'howard',
      miscRef: misc.id,
      text: {
        en: `${misc.rebuttal.en} (${misc.katTip.en})`,
        zh: `${misc.rebuttal.zh}（${misc.katTip.zh}）`
      }
    }
  ];
};
