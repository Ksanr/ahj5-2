const TABLE_HEADERS = ['Название', 'Стоимость', 'Действия'];

export default class Table {
  constructor(container, data, onEdit, onDelete) {
    this.container = container;
    this.onEdit = onEdit;
    this.onDelete = onDelete;
    this.tableEl = null;
    this.render(data);
  }

  render(data) {
    if (this.tableEl) this.tableEl.remove();
    this.tableEl = document.createElement('table');
    this.tableEl.className = 'product-table';

    const thead = document.createElement('thead');
    const headerRow = document.createElement('tr');
    TABLE_HEADERS.forEach((text) => {
      const th = document.createElement('th');
      th.textContent = text;
      headerRow.appendChild(th);
    });
    thead.appendChild(headerRow);
    this.tableEl.appendChild(thead);

    const tbody = document.createElement('tbody');
    data.forEach((item) => {
      const row = this._createRow(item);
      tbody.appendChild(row);
    });
    this.tableEl.appendChild(tbody);

    this.container.innerHTML = '';
    this.container.appendChild(this.tableEl);
  }

  _createRow(item) {
    const tr = document.createElement('tr');
    tr.dataset.id = item.id;

    const tdName = document.createElement('td');
    tdName.textContent = item.name;
    tr.appendChild(tdName);

    const tdPrice = document.createElement('td');
    tdPrice.textContent = item.price;
    tr.appendChild(tdPrice);

    const tdActions = document.createElement('td');
    const editBtn = document.createElement('button');
    editBtn.className = 'btn btn-icon edit-btn';
    editBtn.innerHTML = '✎';
    editBtn.addEventListener('click', () => this.onEdit(item.id));
    tdActions.appendChild(editBtn);

    const delBtn = document.createElement('button');
    delBtn.className = 'btn btn-icon delete-btn';
    delBtn.innerHTML = '✕';
    delBtn.addEventListener('click', () => this.onDelete(item.id));
    tdActions.appendChild(delBtn);

    tr.appendChild(tdActions);
    return tr;
  }
}
