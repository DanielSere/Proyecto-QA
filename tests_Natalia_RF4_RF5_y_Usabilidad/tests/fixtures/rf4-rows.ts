// Filas sintéticas para las pruebas de RF-4 (explorador tabular).
// Tienen la misma forma que una fila de bank-additional.csv, pero los valores
// son inventados y no contienen datos personales.

const base = {
  job: 'admin.',
  marital: 'married',
  education: 'university.degree',
  default: 'no',
  housing: 'yes',
  loan: 'no',
  contact: 'cellular',
  month: 'may',
  day_of_week: 'mon',
  duration: 120,
  campaign: 1,
  pdays: 999,
  previous: 0,
  poutcome: 'nonexistent',
  'emp.var.rate': 1.1,
  'cons.price.idx': 93.994,
  'cons.conf.idx': -36.4,
  euribor3m: 4.857,
  'nr.employed': 5191,
  y: 'no',
};

// Edades elegidas para probar los límites del filtro 30-40.
export const filasValidas = [
  { ...base, age: 29 },
  { ...base, age: 30, job: 'technician' },
  { ...base, age: 35, contact: 'telephone' },
  { ...base, age: 40, job: 'technician', y: 'yes' },
  { ...base, age: 41 },
];

// Fila inválida: contact fuera del dominio permitido (cellular | telephone).
export const filaInvalida = { ...base, age: 50, contact: 'fax' };

export const filtroEdad30a40 = { type: 'between', column: 'age', from: 30, to: 40 };
