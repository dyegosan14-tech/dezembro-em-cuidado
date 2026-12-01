import {test,expect} from '@playwright/test';
import axe from 'axe-core';
import jsQR from 'jsqr';
test.beforeEach(async({page})=>{await page.addInitScript(()=>localStorage.setItem('dec-privacy-notice-v1','ack'))});
test('central de conhecimento, calendário e galeria',async({page})=>{
 await page.goto('/');await expect(page.locator('.month-card')).toHaveCount(12);await expect(page.locator('.trail-card')).toHaveCount(2);
 await page.locator('#library-search').fill('não-existe-123');await expect(page.locator('#library-count')).toContainText('0 materiais');
 await page.locator('#challenge-level').selectOption('advanced');await page.locator('#challenge .challenge-actions button').first().click();await expect(page.locator('.challenge-feedback')).toContainText('Mito');
 await page.locator('.media-open').first().click();await expect(page.locator('#media-preview')).toBeVisible();await page.locator('#close-media').click();await expect(page.locator('#media-preview')).not.toBeVisible();
});
test('QR Code aponta ao endereço definido',async({page})=>{
 await page.goto('/');const result=await page.evaluate(async()=>{const img=new Image();img.src='./images/qr-portal.svg';await img.decode();const c=document.createElement('canvas');c.width=450;c.height=450;const ctx=c.getContext('2d');ctx.drawImage(img,0,0,450,450);return Array.from(ctx.getImageData(0,0,450,450).data)});
 const decoded=jsQR(new Uint8ClampedArray(result),450,450);expect(decoded?.data).toBe('https://patient-tan-wren-82.hostingersite.com/index.html#inicio');
});
test('auditoria axe: sem violações críticas nas páginas públicas',async({page})=>{for(const url of ['/','/privacy/index.html']){await page.goto(url);await page.addScriptTag({content:axe.source});const result=await page.evaluate(()=>axe.run());expect(result.violations.filter(v=>v.impact==='critical').map(v=>v.id)).toEqual([])}});

test('calendário permite selecionar mês e consultar datas',async({page})=>{await page.goto('/');await page.locator('#calendar-filter').selectOption('11');await expect(page.locator('.month-card:visible')).toHaveCount(1);await expect(page.locator('.month-card:visible h3')).toHaveText('Dezembro');await page.locator('.month-card:visible summary').click();await expect(page.locator('.month-card:visible')).toContainText('Dia Mundial de Luta Contra a Aids');await page.locator('#calendar-current').click();await expect(page.locator('.month-card:visible')).toHaveCount(1);await page.locator('#calendar-filter').selectOption('all');await expect(page.locator('.month-card:visible')).toHaveCount(12);});
