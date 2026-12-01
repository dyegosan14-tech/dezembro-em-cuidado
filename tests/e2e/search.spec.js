import {test,expect} from '@playwright/test';
test.beforeEach(async({page})=>{await page.addInitScript(()=>localStorage.setItem('dec-privacy-notice-v1','ack'))});
test('busca local, filtros e navegação',async({page})=>{
 await page.goto('/');await page.locator('#open-search').click();await expect(page.locator('#global-search')).toBeVisible();await expect(page.locator('#global-query')).toBeFocused();
 await page.locator('#global-query').fill('regra abcde');const abcde=page.locator('#global-results .search-result').filter({has:page.getByText('Regra ABCDE',{exact:true})});await expect(abcde).toHaveCount(1);await abcde.click();await expect(page.locator('#global-search')).not.toBeVisible();await expect(page).toHaveURL(/#prevencao$/);
 await page.locator('#open-search').click();await page.locator('#global-query').fill('inexistente-989');await expect(page.locator('#global-count')).toHaveText('0 resultado(s)');await page.keyboard.press('Escape');await expect(page.locator('#global-search')).not.toBeVisible();await expect(page.locator('#global-query')).toHaveValue('');
 expect(await page.evaluate(()=>Object.values(localStorage).some(x=>x.includes('inexistente-989')))).toBe(false);
});
test('atalho de busca por teclado e filtro',async({page})=>{await page.goto('/');await page.keyboard.press('Control+k');await expect(page.locator('#global-search')).toBeVisible();await page.locator('[data-search-filter=orange]').click();await expect(page.locator('#global-results .search-result').first()).toContainText('Dezembro Laranja');await expect(page.locator('[data-search-filter=orange]')).toHaveAttribute('aria-pressed','true')});
