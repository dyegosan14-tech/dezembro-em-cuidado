import {test,expect} from '@playwright/test';
test.beforeEach(async({page},info)=>{if(!info.title.includes('central de privacidade'))await page.addInitScript(()=>{try{localStorage.setItem('dec-privacy-notice-v1','ack')}catch{}});});
test('temas, quiz, FAQ, ABCDE, acessibilidade e mobile',async({page})=>{
 await page.goto('/');await expect(page.locator('h1')).toContainText('Cuidar da vida');
 await page.locator('.hero-switch [data-theme-choice=orange]').click();await expect(page.locator('h1')).toContainText('Sua pele');
 await expect(page.locator('#quiz .quiz-card')).toHaveCount(4);await page.locator('#quiz [data-answer=true]').first().click();await expect(page.locator('#quiz-score')).toContainText('1 de 4');
 await page.locator('#reset-quiz').click();await expect(page.locator('#quiz-score')).toContainText('0 de 4');
 await page.locator('.abcde-item summary').first().click();await expect(page.locator('.abcde-item').first()).toHaveAttribute('open','');
 await page.locator('#faq-list summary').first().click();await expect(page.locator('#faq-list details').first()).toHaveAttribute('open','');
 await page.locator('#dark-toggle').click();await expect(page.locator('html')).toHaveAttribute('data-dark','true');await page.locator('#access-reset').click();
 await page.setViewportSize({width:375,height:812});await page.locator('#menu-toggle').click();await expect(page.locator('#menu-toggle')).toHaveAttribute('aria-expanded','true');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
});

test('ondas contínuas, pausa e movimento reduzido',async({page})=>{
 await page.emulateMedia({reducedMotion:'no-preference'});await page.goto('/');
 const red=page.locator('.ribbon-red'),orange=page.locator('.ribbon-orange');await page.locator('.campaign-ribbon').scrollIntoViewIfNeeded();
 await expect(red).toHaveCSS('animation-name','ribbon-flow-left');
 await expect(orange).toHaveCSS('animation-name','ribbon-flow-right');
 await expect(red).toHaveCSS('animation-iteration-count','infinite');
 await expect(red).toHaveCSS('animation-play-state','running');
 await page.locator('#ribbon-toggle').click();
 await expect(red).toHaveCSS('animation-play-state','paused');
 await page.reload();await expect(red).toHaveCSS('animation-play-state','paused');
 await page.locator('#ribbon-toggle').click();await page.locator('.campaign-ribbon').scrollIntoViewIfNeeded();await expect(red).toHaveCSS('animation-play-state','running');
 await page.emulateMedia({reducedMotion:'reduce'});
 await expect(red).toHaveCSS('animation-name','none');
 await expect(page.locator('#ribbon-toggle')).toBeDisabled();
});

test('atalhos, busca de dúvidas e compartilhamento por campanha',async({page})=>{
 await page.goto('/?campanha=laranja');await expect(page.locator('h1')).toContainText('Sua pele');
 await expect(page.locator('#share-whatsapp')).toHaveAttribute('href',/campanha%3Dlaranja/);
 await page.locator('.section-shortcuts a[href="#prevencao"]').click();await expect(page).toHaveURL(/#prevencao$/);
 await page.locator('#faq-search').fill('nublados');await expect(page.locator('#faq-list details:visible')).toHaveCount(1);
 await page.locator('#faq-search').fill('xyzsemresultado');await expect(page.locator('#faq-empty')).toBeVisible();
 await page.locator('#faq-clear').click();await expect(page.locator('#faq-list details:visible')).toHaveCount(4);
 await page.locator('.hero-switch [data-theme-choice=red]').click();await expect(page.locator('#share-whatsapp')).toHaveAttribute('href',/campanha%3Dvermelho/);
});

test('infográfico e artes educativas',async({page})=>{await page.goto('/');await expect(page.locator('#infographic .chart-card')).toHaveCount(2);await expect(page.locator('#campaign-media .media-card')).toHaveCount(3);await page.locator('.hero-switch [data-theme-choice=orange]').click();await expect(page.locator('#infographic .chart-card')).toHaveCount(1);await expect(page.locator('#infographic')).toContainText('263.280');await page.locator('.qr-panel img').scrollIntoViewIfNeeded();await expect.poll(()=>page.locator('.qr-panel img').evaluate(img=>img.complete&&img.naturalWidth>0)).toBeTruthy();});

test('central de privacidade e limpeza local',async({page})=>{await page.goto('/');await expect(page.locator('#privacy-notice')).toBeVisible();await page.locator('#privacy-dismiss').click();await expect(page.locator('#privacy-notice')).toBeHidden();await page.locator('.hero-switch [data-theme-choice=red]').click();await page.locator('#privacy-footer-link').click();await expect(page.locator('h1')).toContainText('Seus dados.');await page.locator('#clear-preferences').click();expect(await page.evaluate(()=>localStorage.getItem('dec-theme'))).toBeNull();await page.locator('#reset-notice').click();await page.goto('/');await expect(page.locator('#privacy-notice')).toBeVisible();});
