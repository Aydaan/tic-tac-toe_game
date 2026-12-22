import Modal from './Modal.jsx';

// ===== Restart təsdiqi pəncərəsi =====
// Oyunu sıfırlamaq istəyib-istəmədiyini soruşuruq
export default function RestartModal({ onCancel, onConfirm }) {
  return (
    <Modal labelledBy="restart-title" onCancel={onCancel}>
      <h2 id="restart-title" className="modal__title">Restart game?</h2>
      <div className="modal__actions">
        <button type="button" className="btn btn--silver" onClick={onCancel}>No, cancel</button>
        <button type="button" className="btn btn--yellow" onClick={onConfirm}>Yes, restart</button>
      </div>
    </Modal>
  );
}
