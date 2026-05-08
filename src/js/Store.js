export default class Store {
  constructor(initialData = []) {
    this.data = initialData;
    this.listeners = [];
  }

  getAll() {
    return [...this.data];
  }

  getById(id) {
    return this.data.find((item) => item.id === id);
  }

  add(item) {
    this.data.push({ ...item });
    this._notify();
  }

  update(id, newItem) {
    const index = this.data.findIndex((item) => item.id === id);
    if (index !== -1) {
      this.data[index] = { ...newItem };
      this._notify();
    }
  }

  delete(id) {
    this.data = this.data.filter((item) => item.id !== id);
    this._notify();
  }

  subscribe(callback) {
    this.listeners.push(callback);
  }

  _notify() {
    this.listeners.forEach((callback) => callback(this.getAll()));
  }
}
