/**
 * Color Sprout — Hand-crafted SVG illustrations for 36 real-world objects,
 * paint jars, and sticker badges. Crisp at any size with unmistakable colors!
 */
window.COLOR_SPROUT_ART = (function () {
  const OBJECTS = {
    // RED
    apple: `<svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <path d="M51 24 C51 14 57 9 62 9" stroke="#6B4423" stroke-width="5" stroke-linecap="round"/>
      <path d="M52 22 C60 11 74 12 76 20 C67 26 57 25 52 22Z" fill="#2BB673"/>
      <path d="M50 28 C34 19 15 30 16 53 C17 76 33 88 44 86 C48 85 52 85 56 86 C67 88 83 76 84 53 C85 30 66 19 50 28Z" fill="#E63946"/>
      <ellipse cx="33" cy="43" rx="7" ry="11" transform="rotate(-18 33 43)" fill="rgba(255,255,255,0.34)"/>
    </svg>`,
    strawberry: `<svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <path d="M50 24 C30 24 19 37 24 56 C29 73 42 87 50 87 C58 87 71 73 76 56 C81 37 70 24 50 24Z" fill="#E63946"/>
      <path d="M50 11 L55 24 L70 20 L58 30 L68 38 L50 32 L32 38 L42 30 L30 20 L45 24 Z" fill="#2BB673"/>
      <circle cx="38" cy="47" r="2.6" fill="#FFE082"/>
      <circle cx="51" cy="43" r="2.6" fill="#FFE082"/>
      <circle cx="63" cy="49" r="2.6" fill="#FFE082"/>
      <circle cx="43" cy="60" r="2.6" fill="#FFE082"/>
      <circle cx="57" cy="61" r="2.6" fill="#FFE082"/>
      <circle cx="50" cy="73" r="2.6" fill="#FFE082"/>
    </svg>`,
    ladybug: `<svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <path d="M36 27 Q28 16 24 14" stroke="#2D2520" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M64 27 Q72 16 76 14" stroke="#2D2520" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="50" cy="30" r="14" fill="#2D2520"/>
      <ellipse cx="50" cy="59" rx="30" ry="27" fill="#E63946"/>
      <path d="M50 32 L50 86" stroke="#2D2520" stroke-width="4"/>
      <circle cx="36" cy="50" r="5" fill="#2D2520"/>
      <circle cx="64" cy="50" r="5" fill="#2D2520"/>
      <circle cx="39" cy="68" r="4.5" fill="#2D2520"/>
      <circle cx="61" cy="68" r="4.5" fill="#2D2520"/>
      <circle cx="44" cy="26" r="2.5" fill="#FFFFFF"/>
      <circle cx="56" cy="26" r="2.5" fill="#FFFFFF"/>
    </svg>`,

    // BLUE
    whale: `<svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <path d="M38 28 Q35 16 27 18" stroke="#60A5FA" stroke-width="4" stroke-linecap="round"/>
      <path d="M42 28 Q45 14 54 17" stroke="#60A5FA" stroke-width="4" stroke-linecap="round"/>
      <path d="M14 58 C14 38 30 30 50 30 C68 30 78 40 80 54 L92 42 C94 52 91 61 82 62 C80 74 66 80 46 80 C26 80 14 72 14 58Z" fill="#2563EB"/>
      <path d="M16 63 C28 65 44 65 62 63 C60 74 49 79 38 79 C24 79 17 72 16 63Z" fill="#93C5FD"/>
      <circle cx="30" cy="51" r="3.4" fill="#1E293B"/>
      <circle cx="31" cy="50" r="1.2" fill="#FFFFFF"/>
      <path d="M22 61 Q28 66 36 62" stroke="#1E3A8A" stroke-width="2.6" stroke-linecap="round"/>
    </svg>`,
    blueberry: `<svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <path d="M62 28 C72 15 86 17 87 26 C77 32 67 31 62 28Z" fill="#2BB673"/>
      <circle cx="38" cy="60" r="24" fill="#1D4ED8"/>
      <circle cx="63" cy="54" r="23" fill="#2563EB"/>
      <path d="M58 34 L63 40 L68 34 L66 43 L60 43 Z" fill="#1E3A8A"/>
      <ellipse cx="53" cy="48" rx="5" ry="9" transform="rotate(-20 53 48)" fill="rgba(255,255,255,0.34)"/>
      <ellipse cx="29" cy="53" rx="4.5" ry="7.5" transform="rotate(-18 29 53)" fill="rgba(255,255,255,0.28)"/>
    </svg>`,
    umbrella: `<svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <path d="M50 18 L50 76 C50 85 38 86 36 78" stroke="#1E3A8A" stroke-width="5" stroke-linecap="round"/>
      <path d="M14 54 C14 31 30 18 50 18 C70 18 86 31 86 54 C79 49 71 49 64 54 C57 49 43 49 36 54 C29 49 21 49 14 54Z" fill="#2563EB"/>
      <path d="M36 54 C36 33 43 19 50 19 C57 19 64 33 64 54 C57 49 43 49 36 54Z" fill="#3B82F6"/>
      <circle cx="50" cy="16" r="3.8" fill="#1E3A8A"/>
    </svg>`,

    // YELLOW
    sun: `<svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <g stroke="#F59E0B" stroke-width="7" stroke-linecap="round">
        <path d="M50 10 V19"/><path d="M50 81 V90"/>
        <path d="M10 50 H19"/><path d="M81 50 H90"/>
        <path d="M22 22 L28 28"/><path d="M72 72 L78 78"/>
        <path d="M78 22 L72 28"/><path d="M28 72 L22 78"/>
      </g>
      <circle cx="50" cy="50" r="24" fill="#FACC15"/>
      <circle cx="42" cy="46" r="3" fill="#5C3D00"/>
      <circle cx="58" cy="46" r="3" fill="#5C3D00"/>
      <path d="M41 56 Q50 64 59 56" stroke="#5C3D00" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
    banana: `<svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <path d="M74 16 C79 34 74 64 52 78 C37 87 22 86 15 80 C29 77 43 68 53 52 C62 38 64 26 63 17 Z" fill="#FACC15" stroke="#D9A406" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M63 17 L74 16 L71 11 L65 11 Z" fill="#7C5318"/>
      <circle cx="15" cy="80" r="3.5" fill="#7C5318"/>
      <path d="M65 27 C64 41 56 58 37 72" stroke="rgba(255,255,255,0.55)" stroke-width="4" stroke-linecap="round"/>
    </svg>`,
    duck: `<svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <path d="M72 34 L88 38 L72 44 Z" fill="#F97316"/>
      <circle cx="62" cy="34" r="16" fill="#FACC15"/>
      <ellipse cx="44" cy="61" rx="28" ry="20" fill="#FACC15"/>
      <path d="M16 55 C12 45 20 44 26 53 Z" fill="#FACC15"/>
      <path d="M31 60 C38 54 50 56 53 64 C46 70 35 69 31 60Z" fill="#EAB308"/>
      <circle cx="66" cy="31" r="3" fill="#2D2520"/>
      <circle cx="67" cy="30" r="1" fill="#FFFFFF"/>
    </svg>`,

    // GREEN
    frog: `<svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <circle cx="34" cy="30" r="12" fill="#22A861"/>
      <circle cx="66" cy="30" r="12" fill="#22A861"/>
      <circle cx="34" cy="29" r="6" fill="#FFFFFF"/>
      <circle cx="66" cy="29" r="6" fill="#FFFFFF"/>
      <circle cx="35" cy="29" r="3.2" fill="#2D2520"/>
      <circle cx="67" cy="29" r="3.2" fill="#2D2520"/>
      <ellipse cx="50" cy="56" rx="34" ry="25" fill="#22A861"/>
      <ellipse cx="50" cy="64" rx="22" ry="13" fill="#86EFAC"/>
      <path d="M34 52 Q50 61 66 52" stroke="#14532D" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="28" cy="50" rx="5" ry="3" fill="#F472B6" opacity="0.65"/>
      <ellipse cx="72" cy="50" rx="5" ry="3" fill="#F472B6" opacity="0.65"/>
    </svg>`,
    leaf: `<svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <path d="M22 78 C18 46 39 20 80 18 C78 59 54 81 22 78Z" fill="#22A861"/>
      <path d="M18 82 L66 34" stroke="#14532D" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M38 62 L38 45 M38 62 L56 62 M51 49 L51 35 M51 49 L65 49" stroke="#86EFAC" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
    broccoli: `<svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <path d="M41 56 L38 84 C38 87 62 87 62 84 L59 56 Z" fill="#84CC16"/>
      <circle cx="34" cy="46" r="16" fill="#22A861"/>
      <circle cx="66" cy="46" r="16" fill="#22A861"/>
      <circle cx="50" cy="34" r="19" fill="#16A34A"/>
      <circle cx="42" cy="28" r="5" fill="rgba(255,255,255,0.22)"/>
      <circle cx="64" cy="42" r="4" fill="rgba(255,255,255,0.18)"/>
    </svg>`,

    // ORANGE
    carrot: `<svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <path d="M62 28 C64 14 75 11 76 19 C70 25 65 28 62 28Z" fill="#22A861"/>
      <path d="M65 32 C79 22 88 28 84 36 C77 37 70 35 65 32Z" fill="#22A861"/>
      <path d="M61 25 C50 24 22 72 20 82 C20 85 24 85 26 84 C38 78 76 50 74 37 C72 29 66 26 61 25Z" fill="#F97316"/>
      <path d="M49 44 L58 50 M38 56 L47 62 M29 68 L36 73" stroke="#C2410C" stroke-width="3.2" stroke-linecap="round"/>
    </svg>`,
    pumpkin: `<svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <path d="M47 28 C47 16 54 12 60 14" stroke="#15803D" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="34" cy="56" rx="20" ry="25" fill="#EA580C"/>
      <ellipse cx="66" cy="56" rx="20" ry="25" fill="#EA580C"/>
      <ellipse cx="50" cy="56" rx="20" ry="27" fill="#F97316"/>
      <ellipse cx="42" cy="44" rx="5" ry="9" fill="rgba(255,255,255,0.28)"/>
    </svg>`,
    'orange-fruit': `<svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <path d="M51 22 C58 10 72 11 74 19 C64 25 56 24 51 22Z" fill="#22A861"/>
      <circle cx="50" cy="54" r="31" fill="#F97316"/>
      <ellipse cx="38" cy="42" rx="7" ry="11" transform="rotate(-24 38 42)" fill="rgba(255,255,255,0.32)"/>
      <circle cx="62" cy="60" r="2" fill="#C2410C" opacity="0.45"/>
      <circle cx="55" cy="69" r="2" fill="#C2410C" opacity="0.45"/>
      <circle cx="66" cy="49" r="2" fill="#C2410C" opacity="0.45"/>
    </svg>`,

    // PURPLE
    grapes: `<svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <path d="M50 18 L50 28" stroke="#6B4423" stroke-width="5" stroke-linecap="round"/>
      <path d="M50 22 C59 11 73 14 74 22 C65 26 55 25 50 22Z" fill="#22A861"/>
      <circle cx="37" cy="40" r="12" fill="#8B5CF6"/>
      <circle cx="63" cy="40" r="12" fill="#7C3AED"/>
      <circle cx="50" cy="41" r="12" fill="#9333EA"/>
      <circle cx="43" cy="58" r="12" fill="#8B5CF6"/>
      <circle cx="57" cy="58" r="12" fill="#7C3AED"/>
      <circle cx="50" cy="74" r="12" fill="#8B5CF6"/>
      <circle cx="34" cy="36" r="3" fill="rgba(255,255,255,0.38)"/>
      <circle cx="47" cy="37" r="3" fill="rgba(255,255,255,0.38)"/>
      <circle cx="40" cy="54" r="3" fill="rgba(255,255,255,0.35)"/>
    </svg>`,
    eggplant: `<svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <path d="M40 24 C34 40 24 62 34 78 C43 90 66 86 70 68 C74 52 60 32 52 24 Z" fill="#7C3AED"/>
      <path d="M48 12 L52 22 L63 24 L53 31 L48 26 L38 33 L36 22 Z" fill="#22A861"/>
      <path d="M40 42 C36 53 35 62 38 70" stroke="rgba(255,255,255,0.34)" stroke-width="5" stroke-linecap="round"/>
    </svg>`,
    butterfly: `<svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <path d="M46 29 Q40 17 34 15" stroke="#2D2520" stroke-width="3" stroke-linecap="round"/>
      <path d="M54 29 Q60 17 66 15" stroke="#2D2520" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="30" cy="40" rx="18" ry="15" transform="rotate(-18 30 40)" fill="#8B5CF6"/>
      <ellipse cx="70" cy="40" rx="18" ry="15" transform="rotate(18 70 40)" fill="#8B5CF6"/>
      <ellipse cx="33" cy="64" rx="14" ry="12" transform="rotate(14 33 64)" fill="#A855F7"/>
      <ellipse cx="67" cy="64" rx="14" ry="12" transform="rotate(-14 67 64)" fill="#A855F7"/>
      <circle cx="28" cy="39" r="5" fill="#DDD6FE"/>
      <circle cx="72" cy="39" r="5" fill="#DDD6FE"/>
      <rect x="46" y="29" width="8" height="44" rx="4" fill="#2D2520"/>
    </svg>`,

    // PINK
    flamingo: `<svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <path d="M48 64 V86 M56 64 V86" stroke="#BE185D" stroke-width="4" stroke-linecap="round"/>
      <path d="M44 50 C42 36 48 22 61 20 C68 19 72 24 70 29 C65 30 61 28 58 31 C53 36 53 46 56 54" stroke="#F472B6" stroke-width="9" stroke-linecap="round"/>
      <ellipse cx="44" cy="57" rx="22" ry="15" fill="#F472B6"/>
      <path d="M32 54 C40 46 52 48 56 58 C46 64 35 62 32 54Z" fill="#EC4899"/>
      <path d="M70 23 L82 28 L70 31 Z" fill="#2D2520"/>
      <circle cx="64" cy="24" r="2.2" fill="#2D2520"/>
    </svg>`,
    flower: `<svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <path d="M50 56 V88" stroke="#22A861" stroke-width="6" stroke-linecap="round"/>
      <circle cx="50" cy="25" r="14" fill="#F472B6"/>
      <circle cx="72" cy="40" r="14" fill="#F472B6"/>
      <circle cx="64" cy="63" r="14" fill="#F472B6"/>
      <circle cx="36" cy="63" r="14" fill="#F472B6"/>
      <circle cx="28" cy="40" r="14" fill="#F472B6"/>
      <circle cx="50" cy="46" r="14" fill="#FACC15"/>
    </svg>`,
    donut: `<svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <circle cx="50" cy="52" r="32" fill="#D9A066"/>
      <path d="M22 50 C22 33 34 22 50 22 C66 22 78 33 78 50 C73 56 68 51 63 56 C57 62 50 54 44 59 C37 64 30 55 22 50Z" fill="#F472B6"/>
      <circle cx="50" cy="52" r="12" fill="#FFFDF9"/>
      <rect x="34" y="34" width="7" height="3" rx="1.5" transform="rotate(24 34 34)" fill="#FACC15"/>
      <rect x="58" y="32" width="7" height="3" rx="1.5" transform="rotate(-22 58 32)" fill="#FFFFFF"/>
      <rect x="64" y="46" width="7" height="3" rx="1.5" transform="rotate(40 64 46)" fill="#38BDF8"/>
      <rect x="31" y="47" width="7" height="3" rx="1.5" transform="rotate(-35 31 47)" fill="#FFFFFF"/>
    </svg>`,

    // BROWN
    bear: `<svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <circle cx="28" cy="30" r="12" fill="#8B5A2B"/>
      <circle cx="72" cy="30" r="12" fill="#8B5A2B"/>
      <circle cx="28" cy="30" r="6" fill="#C49A6C"/>
      <circle cx="72" cy="30" r="6" fill="#C49A6C"/>
      <circle cx="50" cy="54" r="30" fill="#8B5A2B"/>
      <ellipse cx="50" cy="63" rx="14" ry="11" fill="#D4B08C"/>
      <ellipse cx="50" cy="59" rx="5.5" ry="4" fill="#2D2520"/>
      <circle cx="38" cy="48" r="3.4" fill="#2D2520"/>
      <circle cx="62" cy="48" r="3.4" fill="#2D2520"/>
      <path d="M44 66 Q50 71 56 66" stroke="#2D2520" stroke-width="2.6" stroke-linecap="round"/>
    </svg>`,
    acorn: `<svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <path d="M50 14 V24" stroke="#5C3A1B" stroke-width="5" stroke-linecap="round"/>
      <path d="M26 42 C26 68 38 82 50 86 C62 82 74 68 74 42 Z" fill="#A1622F"/>
      <path d="M20 44 C20 26 34 22 50 22 C66 22 80 26 80 44 Z" fill="#6B4423"/>
      <path d="M38 56 C38 66 42 74 47 77" stroke="rgba(255,255,255,0.28)" stroke-width="4" stroke-linecap="round"/>
    </svg>`,
    cookie: `<svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <circle cx="50" cy="52" r="31" fill="#A1622F"/>
      <circle cx="38" cy="40" r="5" fill="#4A2B12"/>
      <circle cx="62" cy="44" r="4.5" fill="#4A2B12"/>
      <circle cx="49" cy="57" r="5.5" fill="#4A2B12"/>
      <circle cx="35" cy="63" r="4" fill="#4A2B12"/>
      <circle cx="65" cy="65" r="4.5" fill="#4A2B12"/>
    </svg>`,

    // BLACK
    cat: `<svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <path d="M24 44 L22 18 L42 32 Z" fill="#2B2B30"/>
      <path d="M76 44 L78 18 L58 32 Z" fill="#2B2B30"/>
      <circle cx="50" cy="54" r="29" fill="#2B2B30"/>
      <circle cx="39" cy="50" r="4.5" fill="#FACC15"/>
      <circle cx="61" cy="50" r="4.5" fill="#FACC15"/>
      <circle cx="39" cy="50" r="2" fill="#18181B"/>
      <circle cx="61" cy="50" r="2" fill="#18181B"/>
      <path d="M46 58 L54 58 L50 63 Z" fill="#F472B6"/>
      <path d="M18 57 H34 M19 64 H34 M66 57 H82 M66 64 H81" stroke="#6B7280" stroke-width="2.4" stroke-linecap="round"/>
    </svg>`,
    penguin: `<svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <ellipse cx="38" cy="84" rx="10" ry="5" fill="#F97316"/>
      <ellipse cx="62" cy="84" rx="10" ry="5" fill="#F97316"/>
      <ellipse cx="50" cy="53" rx="28" ry="33" fill="#2B2B30"/>
      <ellipse cx="50" cy="60" rx="17" ry="22" fill="#FFFFFF"/>
      <circle cx="40" cy="39" r="3.5" fill="#FFFFFF"/>
      <circle cx="60" cy="39" r="3.5" fill="#FFFFFF"/>
      <circle cx="41" cy="39" r="1.8" fill="#18181B"/>
      <circle cx="59" cy="39" r="1.8" fill="#18181B"/>
      <path d="M44 45 L56 45 L50 53 Z" fill="#F97316"/>
    </svg>`,
    bat: `<svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <path d="M50 42 C36 28 16 32 10 48 C18 48 22 52 24 58 C30 54 36 56 38 62 C44 58 46 60 50 64 C54 60 56 58 62 62 C64 56 70 54 76 58 C78 52 82 48 90 48 C84 32 64 28 50 42Z" fill="#2B2B30"/>
      <path d="M42 40 L44 26 L50 36 L56 26 L58 40 Z" fill="#2B2B30"/>
      <circle cx="45" cy="46" r="2.6" fill="#FFFFFF"/>
      <circle cx="55" cy="46" r="2.6" fill="#FFFFFF"/>
    </svg>`,

    // WHITE
    cloud: `<svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <path d="M26 70 H74 C83 70 88 63 88 55 C88 47 82 41 74 41 C72 28 61 20 49 20 C38 20 29 27 26 37 C17 38 11 45 11 54 C11 63 17 70 26 70Z" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="42" cy="50" r="2.8" fill="#475569"/>
      <circle cx="58" cy="50" r="2.8" fill="#475569"/>
      <path d="M44 58 Q50 63 56 58" stroke="#475569" stroke-width="2.6" stroke-linecap="round"/>
    </svg>`,
    snowman: `<svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <circle cx="50" cy="68" r="21" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="3.5"/>
      <circle cx="50" cy="36" r="15" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="3.5"/>
      <path d="M35 50 H65" stroke="#E63946" stroke-width="7" stroke-linecap="round"/>
      <circle cx="44" cy="33" r="2.3" fill="#2D2520"/>
      <circle cx="56" cy="33" r="2.3" fill="#2D2520"/>
      <path d="M50 37 L63 40 L50 42 Z" fill="#F97316"/>
      <circle cx="50" cy="63" r="2.5" fill="#2D2520"/>
      <circle cx="50" cy="73" r="2.5" fill="#2D2520"/>
    </svg>`,
    sheep: `<svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <path d="M36 70 V84 M62 70 V84" stroke="#475569" stroke-width="5" stroke-linecap="round"/>
      <circle cx="34" cy="48" r="15" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="3"/>
      <circle cx="52" cy="40" r="16" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="3"/>
      <circle cx="66" cy="52" r="15" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="3"/>
      <circle cx="50" cy="58" r="16" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="3"/>
      <circle cx="34" cy="50" r="11" fill="#475569"/>
      <circle cx="30" cy="48" r="2.2" fill="#FFFFFF"/>
      <circle cx="38" cy="48" r="2.2" fill="#FFFFFF"/>
    </svg>`,

    // GRAY
    elephant: `<svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <ellipse cx="26" cy="50" rx="14" ry="19" fill="#94A3B8"/>
      <ellipse cx="74" cy="50" rx="14" ry="19" fill="#94A3B8"/>
      <circle cx="50" cy="49" r="24" fill="#94A3B8"/>
      <path d="M44 56 C44 74 52 84 61 81 C65 79 65 73 60 72" stroke="#64748B" stroke-width="11" stroke-linecap="round"/>
      <circle cx="41" cy="45" r="3.2" fill="#1E293B"/>
      <circle cx="59" cy="45" r="3.2" fill="#1E293B"/>
      <ellipse cx="26" cy="50" rx="7" ry="11" fill="#CBD5E1"/>
      <ellipse cx="74" cy="50" rx="7" ry="11" fill="#CBD5E1"/>
    </svg>`,
    moon: `<svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <circle cx="50" cy="50" r="32" fill="#94A3B8"/>
      <circle cx="39" cy="39" r="7" fill="#64748B" opacity="0.5"/>
      <circle cx="63" cy="56" r="9" fill="#64748B" opacity="0.45"/>
      <circle cx="45" cy="66" r="5" fill="#64748B" opacity="0.45"/>
      <ellipse cx="38" cy="32" rx="6" ry="3.5" transform="rotate(-25 38 32)" fill="rgba(255,255,255,0.34)"/>
    </svg>`,
    koala: `<svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <circle cx="24" cy="38" r="14" fill="#94A3B8"/>
      <circle cx="76" cy="38" r="14" fill="#94A3B8"/>
      <circle cx="24" cy="38" r="7" fill="#E2E8F0"/>
      <circle cx="76" cy="38" r="7" fill="#E2E8F0"/>
      <ellipse cx="50" cy="54" rx="28" ry="25" fill="#94A3B8"/>
      <ellipse cx="50" cy="57" rx="7" ry="10" fill="#334155"/>
      <circle cx="37" cy="49" r="3.4" fill="#1E293B"/>
      <circle cx="63" cy="49" r="3.4" fill="#1E293B"/>
    </svg>`,

    // TEAL
    turtle: `<svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <circle cx="78" cy="52" r="10" fill="#2DD4BF"/>
      <ellipse cx="34" cy="70" rx="8" ry="5" fill="#2DD4BF"/>
      <ellipse cx="60" cy="70" rx="8" ry="5" fill="#2DD4BF"/>
      <path d="M18 62 C18 37 32 28 48 28 C64 28 74 40 74 62 Z" fill="#14B8A6"/>
      <path d="M32 62 C32 45 40 36 48 36 C56 36 62 45 62 62" stroke="#0F766E" stroke-width="3.2" fill="none"/>
      <path d="M25 49 H68" stroke="#0F766E" stroke-width="3.2"/>
      <circle cx="81" cy="50" r="2.2" fill="#0F172A"/>
    </svg>`,
    feather: `<svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <path d="M25 80 C24 44 48 16 78 16 C78 46 56 72 25 80Z" fill="#14B8A6"/>
      <path d="M18 84 L71 24" stroke="#0F766E" stroke-width="4" stroke-linecap="round"/>
      <path d="M40 58 L30 50 M51 45 L40 37 M49 52 L60 56 M60 39 L70 42" stroke="#99F6E4" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
    gem: `<svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <path d="M30 24 H70 L86 44 L50 84 L14 44 Z" fill="#14B8A6"/>
      <path d="M30 24 L42 44 L50 84 L14 44 Z" fill="#0D9488"/>
      <path d="M70 24 L58 44 L50 84 L86 44 Z" fill="#2DD4BF"/>
      <path d="M30 24 H70 L58 44 H42 Z" fill="#5EEAD4"/>
    </svg>`,
  };

  function getObject(id) {
    return OBJECTS[id] || OBJECTS.apple;
  }

  function getPaintJar(hex, isWhite) {
    const stroke = isWhite ? '#CBD5E1' : 'rgba(45,37,32,0.2)';
    return `<svg viewBox="0 0 64 64" width="52" height="52" fill="none" aria-hidden="true">
      <rect x="17" y="10" width="30" height="9" rx="4" fill="#E6DDD1" stroke="rgba(45,37,32,0.22)" stroke-width="2"/>
      <rect x="14" y="18" width="36" height="36" rx="10" fill="${hex}" stroke="${stroke}" stroke-width="2.5"/>
      <path d="M22 25 C22 33 22 39 22 44" stroke="rgba(255,255,255,0.48)" stroke-width="4.5" stroke-linecap="round"/>
      <circle cx="42" cy="44" r="3" fill="rgba(255,255,255,0.28)"/>
    </svg>`;
  }

  function getBadgeIcon(badgeId) {
    const map = {
      'first-splash': '<circle cx="12" cy="12" r="7" fill="#FF6B57"/>',
      'core-explorer': '<path d="M4 17a8 8 0 0 1 16 0" stroke="#E63946" stroke-width="3" fill="none"/><path d="M7 17a5 5 0 0 1 10 0" stroke="#FACC15" stroke-width="3" fill="none"/><path d="M10 17a2 2 0 0 1 4 0" stroke="#2563EB" stroke-width="3" fill="none"/>',
      'all-explorer': '<path d="M12 2.5 14.9 8.4l6.5.9-4.7 4.6 1.1 6.5L12 17.3l-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9Z" fill="#FBBF24" stroke="#B45309" stroke-width="1.3"/>',
      'quiz-detective': '<circle cx="11" cy="11" r="6" fill="#93C5FD" stroke="#1D4ED8" stroke-width="2.2"/><path d="m19 19-3.5-3.5" stroke="#1D4ED8" stroke-width="2.5" stroke-linecap="round"/>',
      'mix-scientist': '<path d="M9 4h6M10 4v5l-4.5 9a2 2 0 0 0 1.8 3h9.4a2 2 0 0 0 1.8-3L14 9V4" fill="#DDD6FE" stroke="#6D28D9" stroke-width="2" stroke-linejoin="round"/>',
      'super-sorter': '<path d="M5 10h14l-1.5 9a2 2 0 0 1-2 1.7h-7a2 2 0 0 1-2-1.7L5 10Z" fill="#86EFAC" stroke="#15803D" stroke-width="2"/><path d="M4 10h16" stroke="#15803D" stroke-width="2.2" stroke-linecap="round"/>',
    };
    return `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">${map[badgeId] || map['all-explorer']}</svg>`;
  }

  return {
    getObject,
    getPaintJar,
    getBadgeIcon,
  };
})();
