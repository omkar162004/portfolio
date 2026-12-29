// Each point is [x, y, radius]. The viewBox keeps the geometry together as it scales.
const blueNodes = [
  [370, 100, 7], [466, 92, 13], [562, 45, 7], [738, 96, 4], [689, 130, 3],
  [517, 324, 8], [630, 289, 6], [470, 460, 10], [370, 479, 7], [234, 388, 10],
  [195, 229, 4], [444, 18, 2], [649, 173, 2],
]
const blackNodes = [
  [693, 24, 10], [570, 111, 8], [595, 203, 8], [674, 207, 7], [626, 241, 5],
  [570, 283, 7], [587, 319, 8], [370, 433, 11], [137, 479, 10], [52, 558, 5],
]

function Nodes({ points, color }) {
  return points.map(([x, y, radius]) => (
    <circle key={x + '-' + y} cx={x} cy={y} r={radius} fill={color} />
  ))
}

function Cube() {
  return (
    <g strokeWidth="1.2" strokeLinejoin="round">
      <path d="M295 180 370 136 515 175 515 298 370 379 295 337Z" fill="white" />
      <path d="M295 180 370 136V183Z M295 180 370 227V320H295Z" fill="black" />
      <path d="M470 197 515 175V298L470 320Z" fill="black" />
      <path d="M370 136A82 82 0 0 1 470 197L432 216A51 51 0 0 0 370 169Z" fill="url(#ink)" />
      <path d="M470 197V320L370 379V320C414 320 431 300 431 269V216Z" fill="url(#ink)" />
      <path stroke="currentColor" fill="none"
        d="M295 180V136L370 100 515 175V298L370 379 295 337V180M370 100V227M470 197V460" />
      <path stroke="black" fill="none" d="M295 180 370 227 470 175M370 227V320H295M370 320H470L515 298" />
      <path stroke="white" fill="none" d="M424 218 474 193M370 169A57 57 0 0 1 433 217" />
      <path stroke="black" fill="none" d="M376 266Q426 313 467 280" />
    </g>
  )
}

export default function Artwork() {
  return (
    <svg viewBox="0 0 750 610" className="art text-accent" aria-hidden="true" focusable="false">
      <defs>
        <pattern id="dot-grid" width="23" height="23" patternUnits="userSpaceOnUse">
          <circle cx="4" cy="4" r="2" fill="#adb2bc" />
        </pattern>
        <linearGradient id="ink" x2="1" y2=".6">
          <stop stopColor="#0038bc" />
          <stop offset=".55" stopColor="#1057fa" />
          <stop offset="1" stopColor="#003bd9" />
        </linearGradient>
      </defs>
      <path fill="url(#dot-grid)" d="M30 18H285V313H30Z" />
      <circle cx="168" cy="68" r="9" stroke="black" fill="white" strokeWidth="3" />
      <g strokeWidth="1.3" fill="none">
        <path stroke="#b4bbc7" strokeDasharray="6 6" d="M0 355 138 480M0 520 139 389M560 90 673 208" />
        <path stroke="currentColor" d="M444 18H533V201M444 18V161M128 176H195V233H128Z
          M165 110V246M90 352H123M107 335V369M234 260H364M137 287V479H370V433
          M224 426V590M272 394V528H518M272 433H370M386 414H516V262" />
        <path stroke="black" strokeWidth="1.7" d="M222 298A201 201 0 0 1 508 52M450 501A222 222 0 0 0 626 241" />
        <path stroke="currentColor" strokeWidth="1.8" d="M52 558 234 388M517 324 587 319 517 428M570 111 693 24 680 177" />
        <path stroke="black" d="M234 388 239 192M137 479H239M466 92 562 45 693 24 689 130" />
        <circle cx="528" cy="194" r="92" fill="url(#ink)" stroke="none" />
        <path stroke="#779ff7" d="M485 276 570 283 528 199 533 84M493 145Q513 130 533 146" />
        <path stroke="black" strokeWidth="1.6" d="M516 143 562 45M693 24 528 199 595 203 689 130
          M595 203 708 211M595 203 587 319 570 283 370 433M484 267 570 283M515 175 528 199" />
        <path stroke="currentColor" d="M689 130 738 96M370 433V479M293 559H344" />
        <circle cx="528" cy="199" r="8" fill="white" stroke="black" />
        <circle cx="517" cy="428" r="5" fill="white" stroke="black" />
      </g>
      <Cube />
      <g stroke="black" strokeWidth="1.3">
        {Array.from({ length: 11 }, (_, i) => (
          <line key={i} x1="160" x2={i < 4 ? 301 : 340} y1={291 + i * 9.5} y2={291 + i * 9.5} />
        ))}
      </g>
      <Nodes color="currentColor" points={blueNodes} />
      <Nodes color="black" points={blackNodes} />
      <g fill="black" fontWeight="600" fontSize="12" letterSpacing="3">
        <text x="362" y="563">DATA — MODEL — SYSTEM</text>
        <text transform="translate(677 567) rotate(-90)" fontSize="11">AI / ML — SYSTEMS</text>
      </g>
    </svg>
  )
}
