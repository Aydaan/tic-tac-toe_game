// ===== 1. X və O ikonları =====
// X işarəsini SVG ilə çəkirik
export function IconX({ className = '' }) {
  return (
    <svg className={`icon icon--x ${className}`} viewBox="0 0 64 64" aria-hidden="true">
      <path d="M14 14l36 36M50 14L14 50" fill="none" stroke="currentColor" strokeWidth="15" strokeLinecap="round" />
    </svg>
  );
}

// O işarəsini SVG ilə çəkirik
export function IconO({ className = '' }) {
  return (
    <svg className={`icon icon--o ${className}`} viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="21" fill="none" stroke="currentColor" strokeWidth="15" />
    </svg>
  );
}

// Verilən işarəyə uyğun ikonu göstəririk
export function Mark({ mark, className }) {
  return mark === 'X' ? <IconX className={className} /> : <IconO className={className} />;
}

// ===== 2. Loqo və restart ikonu =====
// X və O-dan ibarət loqo
export function Logo() {
  return (
    <div className="logo" role="img" aria-label="Tic Tac Toe">
      <IconX />
      <IconO />
    </div>
  );
}

// Restart düyməsinin ikonu
export function IconRestart() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19 12a7 7 0 1 1-2.1-5M18 2v6h-6" fill="none" stroke="currentColor" strokeWidth="3" />
    </svg>
  );
}
