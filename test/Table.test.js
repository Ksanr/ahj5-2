/**
 * @jest-environment jsdom
 */
import Table from '../src/js/Table';

let container;
let onEdit;
let onDelete;
let data;

beforeEach(() => {
  container = document.createElement('div');
  onEdit = jest.fn();
  onDelete = jest.fn();
  data = [
    { id: 1, name: 'Item A', price: 50 },
    { id: 2, name: 'Item B', price: 75 },
  ];
});

test('рендерит таблицу с данными', () => {
  const table = new Table(container, data, onEdit, onDelete);
  expect(table).toBeDefined();
  const rows = container.querySelectorAll('tbody tr');
  expect(rows).toHaveLength(2);
  expect(rows[0].querySelector('td').textContent).toBe('Item A');
});

test('клик по кнопке редактирования вызывает onEdit с id', () => {
  const table = new Table(container, data, onEdit, onDelete);
  expect(table).toBeDefined();
  const editBtn = container.querySelector('.edit-btn');
  editBtn.click();
  expect(onEdit).toHaveBeenCalledWith(1);
});

test('клик по кнопке удаления вызывает onDelete с id', () => {
  const table = new Table(container, data, onEdit, onDelete);
  expect(table).toBeDefined();
  const delBtn = container.querySelector('.delete-btn');
  delBtn.click();
  expect(onDelete).toHaveBeenCalledWith(1);
});
