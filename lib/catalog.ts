// Initial public content copied from the approved concept, not live availability.
// Confirm services, durations, prices, team assignments and resources with the studio.
export const services = [
  { id: 'partial', name: 'Частичен масаж', minutes: 30, price: 28, text: 'Фокус върху зоната, която има нужда от внимание.' },
  { id: 'signature', name: 'Авторски масаж (30+30)', minutes: 60, price: 50, text: 'Твоята комбинация за един час грижа.' },
  { id: 'reflexology', name: 'Рефлексотерапия', minutes: 30, price: 29, text: 'Грижа за ходилата и дланите.' },
] as const;
export const team = [
  { name: 'Анна Накова', role: 'Кинезитерапевт' },
  { name: 'Ади Маринова', role: 'Масажист' },
  { name: 'Христо', role: 'Масажист' },
  { name: 'Симона', role: 'Кинезитерапевт' },
] as const;
