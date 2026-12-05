import { product } from './product';

export const navigation = [
  { label: '核心体验', href: '#experience' },
  { label: '学习工具', href: '#notebook' },
  { label: '使用指南', href: product.guideUrl },
] as const;
