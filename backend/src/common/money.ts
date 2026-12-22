// Tiền lưu bằng số nguyên (đồng) để không bị sai số làm tròn
import { ValueTransformer } from 'typeorm';

// mysql2 trả BIGINT về dạng string
export const bigintTransformer: ValueTransformer = {
  to: (v: number | null | undefined) => (v === null || v === undefined ? v : Math.round(v)),
  from: (v: string | number | null) => (v === null || v === undefined ? null : Number(v)),
};

export const decimalTransformer: ValueTransformer = {
  to: (v: number | null | undefined) => v,
  from: (v: string | number | null) => (v === null || v === undefined ? null : Number(v)),
};

export function roundTo(amount: number, step = 1000): number {
  return Math.round(amount / step) * step;
}
