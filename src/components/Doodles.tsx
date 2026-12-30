export function Heading() {
  return (
    <header className="heading">
      <h1>
        <span className="sr-only">FLAMES Game Online</span>
        <svg viewBox="0 0 466 104" aria-hidden="true" fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Stars and little glints in the margin */}
          <g stroke="currentColor" strokeWidth="2.6">
            <path fill="#ffe377" d="m29 29 5 17 17 2-15 10 2 18-13-13-17 7 10-15L7 41l17 5Z"/>
            <path d="m11 51 16-2 3-15m1 25 6 13M46 17l-1 6m12 0-5 5m7 10 7-2"/>
          </g>
          {/* Hand-lettered title */}
          <g stroke="currentColor" strokeWidth="7.5">
            <path d="M94 23Q86 45 82 70m7-45q18-5 35-5M85 46q13-3 24-3"/>
            <path d="M153 20q-9 24-13 47 12-3 26-3"/>
            <path d="M186 69q12-26 31-50-2 25 0 49m-25-16 31-4"/>
            <path d="M246 67q5-21 14-47l4 37q12-19 27-37-6 28-6 47"/>
            <path d="M321 24q-7 21-12 43l27-4m-19-39q13-4 30-4m-33 25 21-3"/>
            <path d="M397 26c0-14-44 1-36 14 5 7 34 5 28 17-6 12-38 17-35 8"/>
          </g>
          <g stroke="var(--red)" strokeWidth="9" >
            <path d="m121 65 1-1m53 1 1-1m56 1 1-1m63 0 1-1m48 0 1-1"/>
          </g>
          <g stroke="var(--red)" strokeWidth="3.2">
            <path d="M79 88q124-14 311-6M126 94q102-12 218-5"/>
            <path fill="#ffaaa9" d="M425 64c-3-13-22-32-9-39 7-4 13 4 15 12 7-14 26-21 27-8 1 10-21 24-33 35Z"/>
            <path strokeWidth="2" d="m418 36 5-6-4 12 7-9-5 15 7-11-5 16 9-14-7 19 15-26-11 24 18-28-12 22 17-22-8 14 11-12M435 13l4-9m9 12 8-6m1 38 7 1"/>
          </g>
        </svg>
      </h1>
      <p>Let the letters decide</p>
    </header>
  );
}

export function SoundIcon({ muted }: { muted: boolean }) {
  return (
    <svg viewBox="0 0 32 30" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round">
      <path d="M3 11l6-.7 8-7-.7 23-7.5-6.5-6 .3zM9 12l-.3 6"/>
      {muted ? <path d="m22 11 7 8m0-8-8 8"/> : <path d="M21 10q5 5-.5 10m5-14q8 9-.5 18"/>}
    </svg>
  );
}

export function Arrow() {
  return (
    <svg viewBox="0 0 44 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 14q21-3 38-2M29 3q6 6 12 9l-13 9"/>
    </svg>
  );
}

export function PaperPlane() {
  return (
    <svg className="plane" viewBox="0 0 160 140" aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 127c68 9 92-50 67-49-28 1-2 63 43-12" strokeDasharray="5 6" strokeWidth="2.2"/>
      <g strokeWidth="2.8">
        <path fill="#f6fbff" d="M62 29Q100 15 151 7q-8 20-22 65l-26-23-13 10-5-21Z"/>
        <path fill="#b0d2ff" d="m86 38 63-30-52 36-7 15Z"/>
        <path d="m97 44 8 6m-14-9 1 8 4-10m3-2-2 5 9-9M72 46l-19 8m24 3-12 9"/>
      </g>
    </svg>
  );
}
