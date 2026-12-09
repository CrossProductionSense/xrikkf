// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { source } from '@/lib/source';
import { createFromSource } from 'fumadocs-core/search/server';

export const { GET } = createFromSource(source);
