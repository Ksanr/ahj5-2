/**
 * @jest-environment jsdom
 */
import App from '../src/js/App';

describe('App (интеграция)', () => {
  let rootEl;

  beforeEach(() => {
    rootEl = document.createElement('div');
    rootEl.id = 'app';
    document.body.appendChild(rootEl);
  });

  afterEach(() => {
    document.body.innerHTML = '';
  });

  test('инициализирует приложение и отображает начальные данные', () => {
    const app = new App(rootEl);
    app.init();
    const rows = rootEl.querySelectorAll('tbody tr');
    expect(rows).toHaveLength(2);
    expect(rows[0].querySelector('td').textContent).toContain('Товар 1');
  });

  test('добавление товара через полный цикл', () => {
    const app = new App(rootEl);
    app.init();
    const addBtn = rootEl.querySelector('.add-btn');
    addBtn.click();

    // заполняем форму
    document.querySelector('#name').value = 'Новый товар';
    document.querySelector('#price').value = '99.99';
    document.querySelector('form').dispatchEvent(new Event('submit'));

    const rows = rootEl.querySelectorAll('tbody tr');
    expect(rows).toHaveLength(3);
    expect(rows[2].querySelector('td').textContent).toBe('Новый товар');
  });
});
