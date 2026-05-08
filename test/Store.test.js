import Store from '../src/js/Store';

describe('Store (хранилище данных)', () => {
  let store;

  beforeEach(() => {
    store = new Store([
      { id: 1, name: 'Item 1', price: 100 },
      { id: 2, name: 'Item 2', price: 200 },
    ]);
  });

  test('getAll возвращает копию всех элементов', () => {
    const all = store.getAll();
    expect(all).toHaveLength(2);
    expect(all[0].id).toBe(1);
  });

  test('add добавляет элемент и уведомляет подписчиков', () => {
    const mockFn = jest.fn();
    store.subscribe(mockFn);
    store.add({ id: 3, name: 'Item 3', price: 300 });
    expect(store.getAll()).toHaveLength(3);
    expect(mockFn).toHaveBeenCalledWith(store.getAll());
  });

  test('update обновляет элемент и уведомляет', () => {
    const mockFn = jest.fn();
    store.subscribe(mockFn);
    store.update(1, { id: 1, name: 'Updated', price: 150 });
    expect(store.getById(1).name).toBe('Updated');
    expect(mockFn).toHaveBeenCalled();
  });

  test('delete удаляет элемент и уведомляет', () => {
    const mockFn = jest.fn();
    store.subscribe(mockFn);
    store.delete(1);
    expect(store.getAll()).toHaveLength(1);
    expect(mockFn).toHaveBeenCalled();
  });
});
