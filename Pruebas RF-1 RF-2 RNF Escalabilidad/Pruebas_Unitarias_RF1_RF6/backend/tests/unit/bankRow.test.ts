import { describe, expect, it } from 'vitest';
import { BankRowSchema, normalizeRow } from '../../src/models/bankRow';

const validRawRow = (overrides: Record<string, unknown> = {}) => ({
  age: '32',
  job: 'admin.',
  marital: 'married',
  education: 'university.degree',
  default: 'no',
  housing: 'yes',
  loan: 'no',
  contact: 'cellular',
  month: 'may',
  day_of_week: 'mon',
  duration: '120',
  campaign: '1',
  pdays: '999',
  previous: '0',
  poutcome: 'nonexistent',
  'emp.var.rate': '-1.8',
  'cons.price.idx': '92.893',
  'cons.conf.idx': '-46.2',
  euribor3m: '1.313',
  'nr.employed': '5099.1',
  y: 'no',
  ...overrides
});

describe('RF-1 | Normalización y validación de registros bancarios', () => {
  it('RF1-UT-01: normaliza nombres de columnas y convierte valores numéricos', () => {
    const normalized = normalizeRow(validRawRow());
    const result = BankRowSchema.safeParse(normalized);

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.age).toBe(32);
      expect(result.data.duration).toBe(120);
      expect(result.data.emp_var_rate).toBe(-1.8);
    }
  });

  it('RF1-UT-02: convierte pdays=999 en null cuando significa que no hubo contacto previo', () => {
    const normalized = normalizeRow(validRawRow({ pdays: '999' }));
    const result = BankRowSchema.safeParse(normalized);

    expect(result.success).toBe(true);
    if (result.success) expect(result.data.pdays).toBeNull();
  });

  it('RF1-UT-03: rechaza un valor no permitido en la variable contact', () => {
    const result = BankRowSchema.safeParse(normalizeRow(validRawRow({ contact: 'email' })));
    expect(result.success).toBe(false);
  });

  it('RF1-UT-04: rechaza un registro al que le falta el campo obligatorio y', () => {
    const raw = validRawRow();
    delete (raw as Record<string, unknown>).y;
    const result = BankRowSchema.safeParse(normalizeRow(raw));
    expect(result.success).toBe(false);
  });

  // Los siguientes casos se derivan de los rangos del diccionario del SRS.
  // Se espera que fallen contra la implementación actual: sirven para evidenciar
  // restricciones que el esquema todavía no aplica.
  it('RF1-UT-05: rechaza una edad menor al mínimo del SRS (17)', () => {
    const result = BankRowSchema.safeParse(normalizeRow(validRawRow({ age: '16' })));
    expect(result.success).toBe(false);
  });

  it('RF1-UT-06: rechaza una duración superior al máximo del SRS (4918)', () => {
    const result = BankRowSchema.safeParse(normalizeRow(validRawRow({ duration: '4919' })));
    expect(result.success).toBe(false);
  });

  it('RF1-UT-07: rechaza una edad superior al máximo del SRS (98)', () => {
    const result = BankRowSchema.safeParse(normalizeRow(validRawRow({ age: '99' })));
    expect(result.success).toBe(false);
  });

  it('RF1-UT-08: rechaza una campaña menor al mínimo del SRS (1)', () => {
    const result = BankRowSchema.safeParse(normalizeRow(validRawRow({ campaign: '0' })));
    expect(result.success).toBe(false);
  });

  it('RF1-UT-09: rechaza una campaña superior al máximo del SRS (56)', () => {
    const result = BankRowSchema.safeParse(normalizeRow(validRawRow({ campaign: '57' })));
    expect(result.success).toBe(false);
  });

  it('RF1-UT-10: rechaza más de 7 contactos previos', () => {
    const result = BankRowSchema.safeParse(normalizeRow(validRawRow({ previous: '8' })));
    expect(result.success).toBe(false);
  });

  it('RF1-UT-11: rechaza días desde contacto previo por encima del máximo del SRS (999)', () => {
    const result = BankRowSchema.safeParse(normalizeRow(validRawRow({ pdays: '1000' })));
    expect(result.success).toBe(false);
  });

  it('RF1-UT-12: rechaza una ocupación fuera de los valores definidos en el SRS', () => {
    const result = BankRowSchema.safeParse(normalizeRow(validRawRow({ job: 'astronaut' })));
    expect(result.success).toBe(false);
  });
});
