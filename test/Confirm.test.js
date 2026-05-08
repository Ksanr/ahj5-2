/**
 * @jest-environment jsdom
 */
import Confirm from '../src/js/Confirm';

describe('Confirm (диалог подтверждения)', () => {
  test('нажатие "Да" возвращает true', async () => {
    const promise = Confirm.show('Вы уверены?');
    const overlay = document.querySelector('.modal-overlay');
    expect(overlay).not.toBeNull();
    overlay.querySelector('[data-action="yes"]').click();
    await expect(promise).resolves.toBe(true);
  });

  test('нажатие "Нет" возвращает false', async () => {
    const promise = Confirm.show('Вы уверены?');
    const overlay = document.querySelector('.modal-overlay');
    overlay.querySelector('[data-action="no"]').click();
    await expect(promise).resolves.toBe(false);
  });
});
