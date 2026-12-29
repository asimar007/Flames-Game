import DemoPreview from "./DemoPreview";
import { Arrow } from "./Doodles";

export default function InputForm({
  name1,
  name2,
  setName1,
  setName2,
  canPlay,
  onSubmit,
}: {
  name1: string;
  name2: string;
  setName1: (v: string) => void;
  setName2: (v: string) => void;
  canPlay: boolean;
  onSubmit: () => void;
}) {
  const fields = [
    { label: "Your name", value: name1, setValue: setName1 },
    { label: "Crush’s name", value: name2, setValue: setName2 },
  ];

  return (
    <div className="fade-in">
      <form className="names" onSubmit={(event) => {
        event.preventDefault();
        if (canPlay) onSubmit();
      }}>
        {fields.map(({ label, value, setValue }, i) => (
          <label key={label} className="name-field">
            <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {i === 0 ? (
                <path d="M16 4c-9-1-9 14-1 13 9-1 9-13 1-13ZM4 28c1-13 23-13 24-1"/>
              ) : (
                <path d="M15 28C11 22-3 12 5 6c4-3 9 1 11 7 7-15 18-8 12 1-3 5-10 10-13 14Z"/>
              )}
            </svg>
            <span>{label}</span>
            <input
              id={`name-${i}`}
              placeholder="Write here…"
              autoComplete="off"
              spellCheck={false}
              value={value}
              onChange={(e) => setValue(e.target.value.toUpperCase())}
              autoFocus={i === 0}
            />
          </label>
        ))}
        <button className="calculate" type="submit" disabled={!canPlay}>
          Calculate <Arrow />
        </button>
      </form>
      <DemoPreview />
    </div>
  );
}
