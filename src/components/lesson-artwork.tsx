
import type { Lesson } from "@/data";

const artworkClass = "mx-auto block h-full w-full max-w-[460px]";

const stroke = "#65d0c1";
const pale = "#c4e8df";
const coral = "#e08c75";
const gold = "#edb65c";
const panel = "rgba(5,19,25,0.28)";
const border = "rgba(220,244,235,0.24)";

export function LessonArtwork({ art }: { art: Lesson["art"] }) {
  if (art === "circuit") {
    return (
      <svg className={artworkClass} viewBox="0 0 400 220" fill="none" role="img" aria-label="Electrical circuit showing a resistor and voltage relationship">
        <circle cx="200" cy="108" r="76" stroke={stroke} strokeWidth="2.5" />
        <path d="M22 108h102m152 0h102" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
        <path d="m145 119 18-31 18 31 18-31 18 31" stroke={stroke} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M169 151h62" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="22" cy="108" r="6" fill={stroke} />
        <circle cx="378" cy="108" r="6" fill={stroke} />
        <text x="200" y="177" textAnchor="middle" fill={pale} fontSize="14" letterSpacing="2">V = I × R</text>
        <circle cx="105" cy="53" r="4" fill={coral} />
        <circle cx="295" cy="166" r="4" fill={gold} />
        <path d="M76 146h16m-8-8v16M308 54h16m-8-8v16" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" opacity=".7" />
      </svg>
    );
  }

  if (art === "chemistry") {
    return (
      <svg className={artworkClass} viewBox="0 0 400 220" fill="none" role="img" aria-label="Chemistry flask with mole calculation formula">
        <path d="M69 34h91M91 34v67l-45 67a20 20 0 0 0 17 31h84a20 20 0 0 0 17-31l-45-67V34" stroke={stroke} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M61 143h118" stroke={stroke} strokeWidth="2" opacity=".8" />
        <circle cx="91" cy="158" r="6" fill={stroke} />
        <circle cx="122" cy="169" r="5" fill={coral} />
        <circle cx="149" cy="151" r="4" fill={gold} />
        <rect x="205" y="48" width="151" height="118" rx="12" fill={panel} stroke={border} />
        <text x="280" y="82" textAnchor="middle" fill={pale} fontSize="12" letterSpacing="2">MOLE CONCEPT</text>
        <path d="M226 96h108" stroke={stroke} strokeWidth="1.5" opacity=".6" />
        <text x="280" y="128" textAnchor="middle" fill={pale} fontSize="25" fontFamily="Georgia,serif">n = m / M</text>
        <text x="280" y="148" textAnchor="middle" fill={stroke} fontSize="10">MOLAR MASS</text>
        <circle cx="337" cy="31" r="4" fill={coral} />
        <circle cx="354" cy="42" r="2.5" fill={gold} />
      </svg>
    );
  }

  if (art === "quadratic") {
    return (
      <svg className={artworkClass} viewBox="0 0 400 220" fill="none" role="img" aria-label="Coordinate graph showing a quadratic parabola">
        <path d="M55 28v157h292" stroke={border} strokeWidth="1.5" />
        <path d="M55 132h292" stroke={stroke} strokeWidth="1.5" opacity=".7" />
        <path d="M91 48c28 101 67 124 109 124s81-23 109-124" stroke={stroke} strokeWidth="3.5" strokeLinecap="round" />
        <path d="M113 106v26m174-26v26" stroke={stroke} strokeWidth="1.5" strokeDasharray="4 5" opacity=".8" />
        <circle cx="113" cy="106" r="5.5" fill={stroke} />
        <circle cx="287" cy="106" r="5.5" fill={stroke} />
        <circle cx="200" cy="172" r="4" fill={gold} />
        <rect x="118" y="28" width="164" height="38" rx="9" fill={panel} stroke={border} />
        <text x="200" y="52" textAnchor="middle" fill={pale} fontSize="15" fontFamily="Georgia,serif">y = ax² + bx + c</text>
        <path d="m312 153 8 8 15-17" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (art === "adjectives") {
    return (
      <svg className={artworkClass} viewBox="0 0 400 220" fill="none" role="img" aria-label="Adjectives describing a bright yellow kite">
        <rect x="39" y="37" width="322" height="146" rx="14" fill={panel} stroke={border} strokeWidth="1.6" />
        <text x="62" y="65" fill={stroke} fontSize="10" letterSpacing="2">DESCRIBE THE NOUN</text>
        <path d="M62 79h276" stroke={border} strokeWidth="1.4" />
        <path d="m115 102 30 25-30 27-30-27 30-25Z" fill="rgba(237,182,92,.16)" stroke={gold} strokeWidth="2.5" strokeLinejoin="round" />
        <path d="m115 154 4 9-8 8 9-2 7 9 1-11 9-6-11-1-4-9" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M145 127h27" stroke={stroke} strokeWidth="1.5" strokeDasharray="3 4" />
        <text x="190" y="112" fill={pale} fontSize="17" fontFamily="Georgia,serif">a</text>
        <rect x="205" y="91" width="112" height="30" rx="8" fill="rgba(101,208,193,.13)" stroke={stroke} />
        <text x="261" y="111" textAnchor="middle" fill={stroke} fontSize="15" fontWeight="600">bright</text>
        <text x="190" y="149" fill={pale} fontSize="17" fontFamily="Georgia,serif">kite</text>
        <path d="M219 157h98" stroke={border} strokeWidth="1.3" />
        <text x="261" y="174" textAnchor="middle" fill={gold} fontSize="10" letterSpacing="1.4">ADJECTIVE</text>
        <circle cx="335" cy="27" r="4" fill={coral} />
      </svg>
    );
  }

  if (art === "adverbs") {
    return (
      <svg className={artworkClass} viewBox="0 0 400 220" fill="none" role="img" aria-label="Adverb quickly adding detail to the action runs">
        <rect x="39" y="37" width="322" height="146" rx="14" fill={panel} stroke={border} strokeWidth="1.6" />
        <text x="62" y="65" fill={stroke} fontSize="10" letterSpacing="2">ADD DETAIL TO THE ACTION</text>
        <path d="M62 79h276" stroke={border} strokeWidth="1.4" />
        <path d="M77 111h43m-32 13h31m-42 13h37" stroke={coral} strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="139" cy="111" r="9" fill={gold} />
        <path d="m133 125-11 23m17-20 17 17m-26-15-15 16m18-14 3 25" stroke={pale} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="m139 102 9-11 3 12m-14-1 12-1" stroke={pale} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M181 127h25m-7-7 7 7-7 7" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="219" y="91" width="112" height="31" rx="8" fill="rgba(101,208,193,.13)" stroke={stroke} />
        <text x="275" y="111" textAnchor="middle" fill={stroke} fontSize="15" fontWeight="600">quickly</text>
        <text x="219" y="151" fill={pale} fontSize="18" fontFamily="Georgia,serif">runs</text>
        <path d="M219 159h112" stroke={border} strokeWidth="1.3" />
        <text x="275" y="174" textAnchor="middle" fill={gold} fontSize="10" letterSpacing="1.4">ADVERB</text>
        <circle cx="337" cy="27" r="4" fill={coral} />
      </svg>
    );
  }

  if (art === "scratch") {
    return (
      <svg className={artworkClass} viewBox="0 0 400 220" fill="none" role="img" aria-label="Stacked Scratch visual programming blocks">
        <rect x="62" y="39" width="215" height="42" rx="10" fill={gold} />
        <rect x="88" y="88" width="245" height="42" rx="10" fill="#72cfc0" />
        <rect x="113" y="137" width="190" height="42" rx="10" fill={coral} />
        <circle cx="84" cy="60" r="5" fill="#19332d" />
        <circle cx="110" cy="109" r="5" fill="#19332d" />
        <circle cx="135" cy="158" r="5" fill="#19332d" />
        <text x="177" y="65" textAnchor="middle" fill="#19332d" fontSize="13" fontWeight="600">when clicked</text>
        <text x="222" y="114" textAnchor="middle" fill="#19332d" fontSize="13" fontWeight="600">move 10 steps</text>
        <text x="211" y="163" textAnchor="middle" fill="#19332d" fontSize="13" fontWeight="600">repeat</text>
        <path d="m313 50 13 13 25-29" stroke={stroke} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <text x="315" y="192" fill={pale} fontSize="10" letterSpacing="1.5">SEQUENCE</text>
      </svg>
    );
  }

  if (art === "python") {
    return (
      <svg className={artworkClass} viewBox="0 0 400 220" fill="none" role="img" aria-label="Python terminal showing a print statement and its output">
        <rect x="40" y="35" width="320" height="150" rx="13" fill={panel} stroke={border} strokeWidth="1.7" />
        <path d="M40 71h320" stroke={stroke} strokeWidth="1.5" />
        <circle cx="63" cy="53" r="4.5" fill={coral} />
        <circle cx="79" cy="53" r="4.5" fill={gold} />
        <circle cx="95" cy="53" r="4.5" fill={stroke} />
        <text x="67" y="105" fill={stroke} fontFamily="monospace" fontSize="14">01</text>
        <text x="105" y="105" fill={pale} fontFamily="monospace" fontSize="14">print(&quot;hello&quot;)</text>
        <text x="67" y="144" fill={stroke} fontFamily="monospace" fontSize="14">02</text>
        <text x="105" y="144" fill={pale} fontFamily="monospace" fontSize="14">hello</text>
        <path d="M104 157h62" stroke={stroke} strokeWidth="1.5" opacity=".6" />
        <text x="325" y="170" textAnchor="end" fill={stroke} fontSize="10" letterSpacing="1.5">OUTPUT</text>
      </svg>
    );
  }

  if (art === "recursion") {
    return (
      <svg className={artworkClass} viewBox="0 0 400 220" fill="none" role="img" aria-label="Nested function calls illustrating recursion">
        <rect x="76" y="34" width="248" height="150" rx="14" fill={panel} stroke={border} strokeWidth="1.7" />
        <rect x="103" y="57" width="194" height="104" rx="11" stroke={stroke} strokeWidth="2" />
        <rect x="132" y="81" width="136" height="57" rx="9" fill="rgba(101,208,193,0.1)" stroke={stroke} strokeWidth="1.8" />
        <text x="200" y="48" textAnchor="middle" fill={pale} fontSize="11">function call()</text>
        <text x="200" y="115" textAnchor="middle" fill={pale} fontFamily="monospace" fontSize="15">call()</text>
        <path d="M200 19v12m-5-5 5 5 5-5M200 184v16m-5-5 5 5 5-5" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <text x="200" y="176" textAnchor="middle" fill={stroke} fontSize="10" letterSpacing="2">RETURN</text>
        <circle cx="342" cy="48" r="4" fill={coral} />
      </svg>
    );
  }


  return (
    <svg className={artworkClass} viewBox="0 0 400 220" fill="none" role="img" aria-label="JavaScript code editor showing a variable and function">
      <rect x="40" y="35" width="320" height="150" rx="13" fill={panel} stroke={border} strokeWidth="1.7" />
      <path d="M40 71h320" stroke={stroke} strokeWidth="1.5" />
      <circle cx="63" cy="53" r="4.5" fill={coral} />
      <circle cx="79" cy="53" r="4.5" fill={gold} />
      <circle cx="95" cy="53" r="4.5" fill={stroke} />
      <text x="66" y="105" fill={stroke} fontFamily="monospace" fontSize="14">const</text>
      <text x="122" y="105" fill={pale} fontFamily="monospace" fontSize="14">idea = &quot;click&quot;;</text>
      <text x="66" y="145" fill={stroke} fontFamily="monospace" fontSize="14">function</text>
      <text x="148" y="145" fill={pale} fontFamily="monospace" fontSize="14">learn() {"{}"}</text>
      <path d="M66 161h112" stroke={stroke} strokeWidth="1.5" opacity=".7" />
      <text x="333" y="171" textAnchor="end" fill={stroke} fontSize="10" letterSpacing="1.5">SCRIPT.JS</text>
    </svg>
  );
}
