import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { PDFDocument } from 'pdf-lib';
import { composePdf, PAGE_HEIGHT, PAGE_WIDTH } from '../src/compose';
import type { Order, SourcePage } from '../src/types';
import { fiveProducts } from './layout-fixtures';

const order = (id = '261020TEST001'): Order => ({
  id, tracking: 'TW1234567890A', products: [{ index: 1, name: '測試商品', variant: '小', quantity: 2, sku: 'TEST-SKU-01' }], buyerNote: '', sellerNote: '',
});
const page = (orderId = '261020TEST001', tracking = 'TW1234567890A', index = 0): SourcePage => ({
  index, orderId, tracking, recipient: '測試收件人', bounds: { left: 0, bottom: 0, right: 210, top: 300 },
});

test('long batches paginate within each order, with exact 100x150 mm pages', async () => {
  const source = await PDFDocument.create();
  source.addPage([210, 300]).drawText('TEST SHIPPING LABEL');
  const bytes = await source.save();
  const font = await readFile(new URL('../public/fonts/NotoSansTC-Regular.ttf', import.meta.url));
  const many = order();
  many.products = Array.from({ length: 6 }, (_, i) => ({ ...many.products[0], index: i + 1, name: `測試商品${i + 1}` }));
  many.buyerNote = '備註內容\n'.repeat(30);
  const result = await composePdf(bytes, [{ order: many, source: page() }], font);
  const output = await PDFDocument.load(result.bytes);
  assert.ok(output.getPageCount() > 2);
  assert.equal(result.groups[0].pages.length, output.getPageCount());
  assert.ok(result.warnings.some((message) => message.includes('連續取用')));
  for (const outputPage of output.getPages()) {
    assert.equal(outputPage.getWidth(), PAGE_WIDTH);
    assert.equal(outputPage.getHeight(), PAGE_HEIGHT);
  }
});

test('five full-length products fit on one picking label with intact 100x150 mm output', async () => {
  const source = await PDFDocument.create();
  source.addPage([210, 300]).drawText('LAYOUT TEST - NOT FOR SHIPPING');
  const font = await readFile(new URL('../public/fonts/NotoSansTC-Regular.ttf', import.meta.url));
  for (const products of [
    fiveProducts,
    fiveProducts.map((product) => ({ ...product, name: fiveProducts[0].name, variant: fiveProducts[0].variant })),
  ]) {
    const result = await composePdf(await source.save(), [{ order: { ...order(), products }, source: page() }], font);
    const output = await PDFDocument.load(result.bytes);
    assert.equal(output.getPageCount(), 2, 'one shipping page followed by exactly one picking page');
    assert.deepEqual(result.groups[0].pages, [0, 1]);
    assert.equal(result.groups[0].quantity, 15);
    assert.equal(result.warnings.length, 0);
    assert.equal(output.getPage(1).getWidth(), PAGE_WIDTH);
    assert.equal(output.getPage(1).getHeight(), PAGE_HEIGHT);
  }
});

test('picking slips show carrier and tracking, and every page gets a centered NN-k label', async () => {
  const { getDocument } = await import('pdfjs-dist/legacy/build/pdf.mjs');
  const { carrierName } = await import('../src/combined-layout');
  assert.equal(carrierName('shopee', ''), '蝦皮店到店');
  assert.equal(carrierName('general', '宅配HCT'), '新竹物流');
  assert.equal(carrierName('general', '嘉里快遞日期'), '嘉里快遞');
  assert.equal(carrierName('general', '宅配'), '其他物流');
  const source = await PDFDocument.create();
  source.addPage([210, 300]).drawText('TEST SHIPPING LABEL');
  source.addPage([210, 300]).drawText('TEST SHIPPING LABEL');
  const font = await readFile(new URL('../public/fonts/NotoSansTC-Regular.ttf', import.meta.url));
  const long = order('261020TEST002');
  long.tracking = '';
  long.buyerNote = '備註內容\n'.repeat(30);
  const result = await composePdf(await source.save(), [
    { order: order(), source: { ...page(), carrier: '新竹物流' } },
    { order: long, source: { ...page('261020TEST002', '', 1), carrier: '全家' } },
  ], font);
  assert.ok(result.warnings.some(message => message.includes('未列物流單號')));
  const doc = await getDocument({ data: result.bytes }).promise;
  const texts: string[] = [];
  for (let n = 1; n <= doc.numPages; n++) {
    const items = (await (await doc.getPage(n)).getTextContent()).items as { str: string; transform: number[] }[];
    texts.push(items.map(item => item.str).join(''));
    const label = items.find(item => /^\d{2}-\d$/.test(item.str));
    assert.ok(label && label.transform[5] < 20, `page ${n} has a bottom label`);
  }
  assert.deepEqual(texts.map(text => text.match(/\d{2}-\d$/)?.[0]),
    ['01-1', '01-2', ...Array.from({ length: texts.length - 2 }, (_, i) => `02-${i + 1}`)]);
  assert.ok(texts.length >= 5, 'the long order continues onto 02-3');
  assert.ok(texts[1].includes('新竹物流') && texts[1].includes('TW1234567890A') && !texts[1].includes('收件人'));
  assert.ok(texts[3].includes('全家') && texts[3].includes('單號請見寄件單'));
  assert.ok(!texts.some(text => /\d{2} \/ \d{2}|-\d\/\d/.test(text)), 'old batch counters are gone');
  await doc.cleanup();
});

test('unsupported characters in notes are dropped; in product data they are named by code point', async () => {
  const source = await PDFDocument.create();
  source.addPage([210, 300]).drawText('TEST SHIPPING LABEL');
  const font = await readFile(new URL('../public/fonts/NotoSansTC-Regular.ttf', import.meta.url));
  const ok = await composePdf(await source.save(), [{ order: { ...order(), buyerNote: '謝謝\u0000🙏', sellerNote: '\u0001' }, source: page() }], font);
  assert.ok(ok.bytes.length > 0);
  const bad = order();
  bad.products = [{ ...bad.products[0], name: '測試\u0001' }];
  await assert.rejects(composePdf(await source.save(), [{ order: bad, source: page() }], font),
    (error: any) => error.message.includes('U+0001'));
});
