import {test,expect} from '@playwright/test';
import {mkdtempSync,readFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import http from 'node:http';
import {site,campaignPortals} from '../../src/data/siteConfig.js';
let root,server,origin,release;
const mime={html:'text/html; charset=utf-8',js:'application/javascript; charset=utf-8',css:'text/css; charset=utf-8',svg:'image/svg+xml',png:'image/png',webp:'image/webp',json:'application/json',webmanifest:'application/manifest+json',xml:'application/xml',txt:'text/plain'};
test.beforeAll(async()=>{
 root=mkdtempSync(join(tmpdir(),'saude-hostinger-'));
 execFileSync(process.execPath,['scripts/hostinger.mjs',root]);
 release=JSON.parse(readFileSync(join(root,'release.json'),'utf8'));
 const csp=readFileSync(join(root,'.htaccess'),'utf8').match(/Header always set Content-Security-Policy "([^"]+)"/)?.[1];
 if(!csp)throw Error('CSP ausente no pacote');
 server=http.createServer((req,res)=>{const file=new URL(req.url,'http://127.0.0.1').pathname.slice(1)||'index.html';if(file.startsWith('.')||!(Object.hasOwn(release.files,file)||file==='release.json')){res.writeHead(404);res.end();return}res.writeHead(200,{'Content-Type':mime[file.split('.').pop()]||'application/octet-stream','Content-Security-Policy':csp,'X-Content-Type-Options':'nosniff'});res.end(readFileSync(join(root,file)))});
 await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(0,'127.0.0.1',resolve)});origin='http://127.0.0.1:'+server.address().port;
});
test.afterAll(async()=>{if(server){server.closeAllConnections?.();await new Promise(r=>server.close(r))}if(root)rmSync(root,{recursive:true,force:true})});
test('pacote publicado: manifesto, SEO e isolamento administrativo',async()=>{
 expect(release.version).toBe(site.version);
 for(const [file,hash] of Object.entries(release.files))expect(createHash('sha256').update(readFileSync(join(root,file))).digest('hex'),file).toBe(hash);
 const html=readFileSync(join(root,'index.html'),'utf8');expect(html).toContain('<link rel="canonical" href="'+site.primary+'">');
 for(const p of campaignPortals.filter(p=>p.url.startsWith('https:')))expect(html).toContain('href="'+p.url+'"');
 expect(readFileSync(join(root,'sitemap.xml'),'utf8')).toContain('<loc>'+site.primary+'</loc>');
 expect(readFileSync(join(root,'robots.txt'),'utf8')).toContain('Sitemap: '+site.primary+'sitemap.xml');
 for(const file of ['/governance/server.mjs','/.htaccess','/package.json','/governance.sqlite'])expect((await fetch(origin+file)).status).toBe(404);
});
test('pacote estático: agenda mobile funciona com CSP e sem recursos externos',async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.addInitScript(()=>localStorage.setItem('dec-privacy-notice-v1','ack'));
 const errors=[],external=[];page.on('pageerror',e=>errors.push(e.message));
 await page.route('**/*',route=>{const u=route.request().url();if(u.startsWith('http')&&!u.startsWith(origin+'/')){external.push(u);return route.abort()}return route.continue()});
 await page.goto(origin+'/');await expect(page.locator('.month-card')).toHaveCount(12);
 await page.locator('#calendar-linked').click();await expect(page.locator('.month-card:visible')).toHaveCount(3);
 for(const p of campaignPortals.filter(p=>p.url.startsWith('https:'))){const a=page.locator('#month-'+p.month+' .calendar-portal-link');await expect(a).toHaveAttribute('href',p.url);await expect(a).toHaveAttribute('target','_blank')}
 await page.locator('#calendar-linked').click();await expect(page.locator('.month-card:visible')).toHaveCount(12);
 const layout=await page.locator('#calendario').evaluate(el=>({width:el.clientWidth,scroll:el.scrollWidth}));expect(layout.scroll).toBeLessThanOrEqual(layout.width+2);
 await page.locator('#agenda-month').selectOption('9');const pending=page.waitForEvent('download');await page.locator('#download-agenda').click();expect((await pending).suggestedFilename()).toMatch(/-10\.ics$/);
 await page.goto(origin+'/privacy/index.html');await expect(page.locator('#download-local-report')).toBeVisible();
 expect(errors).toEqual([]);expect(external).toEqual([]);
});
