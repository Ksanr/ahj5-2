export default class Confirm {
  static show(message) {
    return new Promise((resolve) => {
      const overlay = document.createElement('div');
      overlay.className = 'modal-overlay';
      overlay.innerHTML = `
        <div class="modal modal-confirm">
          <p>${message}</p>
          <div class="modal-actions">
            <button class="btn btn-primary" data-action="yes">Да</button>
            <button class="btn btn-secondary" data-action="no">Нет</button>
          </div>
        </div>
      `;
      document.body.appendChild(overlay);

      const handle = (e) => {
        const { action } = e.target.dataset;
        if (action) {
          overlay.remove();
          resolve(action === 'yes');
        }
      };
      overlay.addEventListener('click', handle);
    });
  }
}
