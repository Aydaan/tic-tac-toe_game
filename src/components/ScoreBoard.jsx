// ===== Xal lövhəsi =====
export default function ScoreBoard({ scores, mode, p1Mark }) {
  // İşarənin kimə aid olduğunu tapırıq (You, CPU, P1, P2)
  const owner = (mark) => {
    const isP1 = mark === p1Mark;
    if (mode === 'cpu') return isP1 ? 'You' : 'CPU';
    return isP1 ? 'P1' : 'P2';
  };

  // Göstəriləcək üç xanın məlumatları
  const items = [
    { key: 'X', label: `X (${owner('X')})`, color: 'teal' },
    { key: 'tie', label: 'Ties', color: 'silver' },
    { key: 'O', label: `O (${owner('O')})`, color: 'yellow' },
  ];

  // Xalları ekrana çıxarırıq
  return (
    <dl className="scores">
      {items.map(({ key, label, color }) => (
        <div key={key} className={`scores__item scores__item--${color}`}>
          <dt>{label}</dt>
          <dd>{scores[key]}</dd>
        </div>
      ))}
    </dl>
  );
}
