const FORM_TEMPLATE = `
  <div class="modal-overlay">
    <div class="modal">
      <h3 class="modal-title"></h3>
      <form>
        <div class="form-group">
          <label for="name">Название</label>
          <input type="text" id="name" name="name" required>
          <span class="error" data-error="name"></span>
        </div>
        <div class="form-group">
          <label for="price">Стоимость</label>
          <input type="number" id="price" name="price" required>
          <span class="error" data-error="price"></span>
        </div>
        <div class="modal-actions">
          <button type="submit" class="btn btn-primary">Сохранить</button>
          <button type="button" class="btn btn-secondary cancel-btn">Отмена</button>
        </div>
      </form>
    </div>
  </div>
`;

export default class Form {
  constructor(onSave) {
    this.onSave = onSave;
    this.element = null;
    this.editItemId = null;
  }

  show(item = null) {
    this.remove(); // удалить предыдущую форму, если осталась
    const wrapper = document.createElement('div');
    wrapper.innerHTML = FORM_TEMPLATE;
    this.element = wrapper.firstElementChild; // .modal-overlay
    document.body.appendChild(this.element);

    this._bindEvents();
    this._setTitle(item ? 'Редактировать товар' : 'Добавить товар');

    if (item) {
      this.editItemId = item.id;
      this.element.querySelector('#name').value = item.name;
      this.element.querySelector('#price').value = item.price;
    } else {
      this.editItemId = null;
      this.element.querySelector('#name').value = '';
      this.element.querySelector('#price').value = '';
    }
    this._clearErrors();
  }

  hide() {
    if (this.element) {
      this.element.remove();
      this.element = null;
    }
  }

  remove() {
    const existing = document.querySelector('.modal-overlay');
    if (existing) existing.remove();
    this.element = null;
  }

  _bindEvents() {
    const overlay = this.element;
    const cancelBtn = overlay.querySelector('.cancel-btn');
    const form = overlay.querySelector('form');

    cancelBtn.addEventListener('click', () => this.hide());
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) this.hide();
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.querySelector('#name').value.trim();
      const priceStr = form.querySelector('#price').value.trim();
      const errors = this._validate(name, priceStr);
      if (Object.keys(errors).length > 0) {
        this._showErrors(errors);
        return;
      }
      const price = parseFloat(priceStr);
      const newItem = { name, price };
      this.onSave(newItem, this.editItemId);
      this.hide();
    });
  }

  _validate(name, priceStr) {
    const errors = {};
    if (!name) errors.name = 'Название обязательно';
    if (!priceStr) {
      errors.price = 'Стоимость обязательна';
    } else {
      const price = parseFloat(priceStr);
      if (Number.isNaN(price) || price <= 0) {
        errors.price = 'Введите число больше 0';
      }
    }
    return errors;
  }

  _showErrors(errors) {
    this._clearErrors();
    Object.entries(errors).forEach(([field, msg]) => {
      const errorSpan = this.element.querySelector(`[data-error="${field}"]`);
      if (errorSpan) errorSpan.textContent = msg;
    });
  }

  _clearErrors() {
    const errorSpans = this.element.querySelectorAll('.error');
    errorSpans.forEach((span) => { span.textContent = ''; });
  }

  _setTitle(title) {
    const titleEl = this.element.querySelector('.modal-title');
    if (titleEl) titleEl.textContent = title;
  }
}
