/**
 * @jest-environment jsdom
 */
import Form from '../src/js/Form';

let formInstance;
let mockOnSave;

beforeEach(() => {
  document.body.innerHTML = '';
  mockOnSave = jest.fn();
  formInstance = new Form(mockOnSave);
});

afterEach(() => {
  document.body.innerHTML = '';
});

const fillAndSubmit = (name, price) => {
  formInstance.show();
  document.querySelector('#name').value = name;
  document.querySelector('#price').value = price;
  document.querySelector('form').dispatchEvent(new Event('submit'));
};

describe('Form (модальная форма)', () => {
  test('показывает форму добавления (пустую)', () => {
    formInstance.show();
    expect(document.querySelector('#name').value).toBe('');
    expect(document.querySelector('#price').value).toBe('');
    expect(document.querySelector('.modal-title').textContent).toContain('Добавить');
  });

  test('показывает форму редактирования с заполненными полями', () => {
    formInstance.show({ id: 1, name: 'Товар', price: 500 });
    expect(document.querySelector('#name').value).toBe('Товар');
    expect(document.querySelector('#price').value).toBe('500');
    expect(document.querySelector('.modal-title').textContent).toContain('Редактировать');
  });

  test('вызывает onSave при валидных данных', () => {
    fillAndSubmit('Товар X', '300');
    expect(mockOnSave).toHaveBeenCalledTimes(1);
    expect(mockOnSave).toHaveBeenCalledWith({ name: 'Товар X', price: 300 }, null);
  });

  test('показывает ошибку, если название пустое', () => {
    fillAndSubmit('', '100');
    expect(mockOnSave).not.toHaveBeenCalled();
    expect(document.querySelector('[data-error="name"]').textContent).toBeTruthy();
  });

  test('показывает ошибку, если цена не положительное число', () => {
    fillAndSubmit('Товар', '-5');
    expect(mockOnSave).not.toHaveBeenCalled();
    expect(document.querySelector('[data-error="price"]').textContent).toBeTruthy();
  });

  test('очищает ошибки при повторном открытии', () => {
    fillAndSubmit('', '');
    formInstance.hide();
    formInstance.show();
    const errors = document.querySelectorAll('.error');
    errors.forEach((el) => expect(el.textContent).toBe(''));
  });
});
