import Store from './Store';
import Table from './Table';
import Form from './Form';
import Confirm from './Confirm';

const INITIAL_DATA = [
  { id: 1, name: 'Товар 1', price: 100 },
  { id: 2, name: 'Товар 2', price: 200 },
];

let nextId = INITIAL_DATA.length + 1;

export default class App {
  constructor(rootEl) {
    this.rootEl = rootEl;
    this.store = new Store(INITIAL_DATA);
    this.table = null;
    this.form = null;
  }

  init() {
    // Создаём контейнер для таблицы и кнопку добавления
    this.rootEl.innerHTML = `
      <div class="toolbar">
        <button class="btn btn-primary add-btn">+ Добавить товар</button>
      </div>
      <div class="table-container"></div>
    `;
    const tableContainer = this.rootEl.querySelector('.table-container');

    const data = this.store.getAll();
    this.table = new Table(
      tableContainer,
      data,
      this._onEdit.bind(this),
      this._onDelete.bind(this),
    );

    this.form = new Form(this._onSave.bind(this));

    this.store.subscribe((newData) => {
      this.table.render(newData);
    });

    const addBtn = this.rootEl.querySelector('.add-btn');
    addBtn.addEventListener('click', () => this.form.show());
  }

  _onEdit(id) {
    const item = this.store.getById(id);
    if (item) {
      this.form.show(item);
    }
  }

  _onDelete(id) {
    Confirm.show('Вы уверены, что хотите удалить этот товар?')
      .then((confirmed) => {
        if (confirmed) {
          this.store.delete(id);
        }
      });
  }

  _onSave(item, id) {
    if (id) {
      this.store.update(id, { ...item, id });
    } else {
      const newItem = { ...item, id: nextId };
      nextId += 1;
      this.store.add(newItem);
    }
  }
}
