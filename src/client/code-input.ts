for (const group of document.querySelectorAll<HTMLElement>(
  '[data-code-input]',
)) {
  const boxes = Array.from(group.querySelectorAll<HTMLInputElement>('input'));
  const autoSubmit = group.dataset.autosubmit === 'true';

  function fillFrom(startIndex: number, value: string) {
    const digits = value.replace(/\D/g, '').split('');
    let index = startIndex;

    for (const digit of digits) {
      if (index >= boxes.length) break;
      boxes[index].value = digit;
      index++;
    }

    boxes[Math.min(index, boxes.length - 1)].focus();

    if (autoSubmit && boxes.every((box) => box.value !== '')) {
      group.closest('form')?.requestSubmit();
    }
  }

  boxes.forEach((box, index) => {
    box.addEventListener('input', () => {
      const text = box.value;
      box.value = '';
      fillFrom(index, text);
    });

    box.addEventListener('paste', (event) => {
      event.preventDefault();
      fillFrom(index, event.clipboardData?.getData('text') ?? '');
    });

    box.addEventListener('keydown', (event) => {
      if (event.key === 'Backspace' && box.value === '' && index > 0) {
        event.preventDefault();
        boxes[index - 1].value = '';
        boxes[index - 1].focus();
      }
      if (event.key === 'ArrowLeft' && index > 0) boxes[index - 1]!.focus();
      if (event.key === 'ArrowRight' && index < boxes.length - 1)
        boxes[index + 1]!.focus();
    });
  });
}

for (const button of document.querySelectorAll<HTMLButtonElement>(
  '[data-countdown]',
)) {
  const label = button.textContent ?? '';
  let seconds = Number(button.dataset.countdown);

  button.disabled = true;
  button.textContent = `${label} (${seconds})`;

  const interval = setInterval(() => {
    seconds--;
    button.textContent = `${label} (${seconds})`;
    if (seconds <= 0) {
      clearInterval(interval);
      button.disabled = false;
      button.textContent = label;
    }
  }, 1000);
}
