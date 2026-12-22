import { useEffect, useRef } from 'react';

// ===== Ümumi pəncərə (modal) =====
export default function Modal({ labelledBy, onCancel, children }) {
  // dialog elementinə müraciət üçün ref yaradırıq
  const ref = useRef(null);

  // Komponent görünəndə pəncərəni açır, silinəndə bağlayırıq
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog.open) dialog.showModal();
    return () => dialog.close();
  }, []);

  // Escape basılanda ləğv funksiyasını çağırırıq
  const handleKeyDown = (event) => {
    if (event.key !== 'Escape') return;
    event.preventDefault();
    onCancel?.();
  };

  return (
    <dialog
      ref={ref}
      className="modal"
      aria-labelledby={labelledBy}
      onKeyDown={handleKeyDown}
      onCancel={(event) => event.preventDefault()}
    >
      {children}
    </dialog>
  );
}
