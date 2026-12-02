import { writeFile } from 'node:fs/promises';

const url = process.env.VITE_DATA_URL;
if (!url) throw new Error('Defina VITE_DATA_URL com a URL pública da API.');

const response = await fetch(url, { signal: AbortSignal.timeout(30000), redirect: 'error' });
if (!response.ok) throw new Error('A API respondeu com o status ' + response.status + '.');

const { eixo_i, eixo_ii } = await response.json();
if (![eixo_i, eixo_ii].every(eixo => Array.isArray(eixo) && eixo.length > 0)) {
  throw new Error('A API precisa fornecer dados para os dois eixos.');
}

const destination = new URL('./dist/sub-regioes.json', import.meta.url);
await writeFile(destination, JSON.stringify({ eixo_i, eixo_ii }));
console.log('Cópia pública dos indicadores preparada para o Pages.');
