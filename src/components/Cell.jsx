import { Mark } from './Icons.jsx';

// ===== Lövhənin bir xanası =====
export default function Cell({ index, value, turn, isWinning, disabled, onClick }) {
  // Xananın sətir və sütun nömrəsini hesablayırıq
  const row = Math.floor(index / 3) + 1;
  const column = (index % 3) + 1;
  // Qalib xanaya əlavə CSS klası veririk
  const className = ['cell', isWinning && `cell--win-${value.toLowerCase()}`]
    .filter(Boolean)
    .join(' ');

  // Dolu xanada işarəni, boş xanada isə hover üçün önizləməni göstəririk
  return (
    <button
      type="button"
      className={className}
      onClick={onClick}
      disabled={disabled || Boolean(value)}
      aria-label={`Row ${row}, column ${column}: ${value ?? 'empty'}`}
    >
      {value ? <Mark mark={value} /> : !disabled && <Mark mark={turn} className="cell__preview" />}
    </button>
  );
}
