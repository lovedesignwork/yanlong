// Read-only crawl of a local build or the deployed website.
import assert from 'node:assert/strict';
import fs from 'node:fs';
const origin='https://yanlongphuket.com';
const base=process.argv[2]||origin;
const get=async(path,agent='Mozilla/5.0')=>{
  const response=await fetch(base+path,{headers:{'User-Agent':agent},redirect:'manual'});
  assert.equal(response.status,200,agent+' '+path+' '+response.status);
  return response.text();
};
const robots=await get('/robots.txt');
assert.ok(!robots.includes('Disallow: /_next')&&robots.includes('Allow: /'));
const sitemap=await get('/sitemap.xml');
const paths=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([,url])=>{
  assert.equal(new URL(url).origin,origin);
  return new URL(url).pathname;
});
assert.equal(new Set(paths).size,paths.length);
assert.ok(paths.length>=15);
const titles=new Set(), descriptions=new Set(), linked=new Set();
let menuCount=0;
async function inspect(path){
 const html=await get(path);
 const doc=html.replace(/<script[\s\S]*?<\/script>/g,'').replace(/<!--.*?-->/g,'');
 const thai=path.startsWith('/th');
 const title=doc.match(/<title>([^<]*)<\/title>/)?.[1];
 const desc=doc.match(/<meta name="description" content="([^"]*)"/)?.[1];
 assert.ok(title&&desc&&!titles.has(title)&&!descriptions.has(desc),path+' metadata');
 titles.add(title);descriptions.add(desc);
 assert.ok(doc.includes('<html lang="'+(thai?'th':'en')+'"'),path+' language');
 assert.equal((doc.match(/<h1[ >]/g)||[]).length,1,path+' heading');
 assert.doesNotMatch(doc,/content="noindex|Best Peking Duck in Thailand|<input[^>]*type="(?:number|time|date)"/i);
 assert.equal(new URL(doc.match(/<link rel="canonical" href="([^"]+)"/)[1]).href,origin+path,path+' canonical');
 assert.ok(doc.includes('property="og:image" content="'+origin+'/images/yan-long-phuket.jpg"'),path+' preview');
 if(!path.startsWith('/blog')){
   const en=(thai?path.slice(3):path)||'/';
   for(const [lang,target] of Object.entries({en,th:'/th'+(en==='/'?'':en),'x-default':en})){
     assert.ok(paths.includes(target)&&doc.toLowerCase().replaceAll('href="'+origin+'"','href="'+origin+'/"').includes('hreflang="'+lang+'" href="'+origin+target+'"'),path+' '+lang);
   }
 }
 for(const [,href] of doc.matchAll(/<a [^>]*?href="(\/[^"]*)"/g))linked.add(new URL(href,origin).pathname);
 const schema=[...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m=>JSON.parse(m[1]));
 const ofType=t=>schema.filter(v=>v['@type']===t);
 assert.equal(ofType('Restaurant').length,1,path);
 const r=ofType('Restaurant')[0];
 assert.equal(r.telephone,'+66611729697');
 assert.equal(r.openingHoursSpecification[0].dayOfWeek.length,7);
 assert.equal(r.hasMenu,origin+(thai?'/th':'')+'/menu');
 assert.ok(!r.award&&!r.aggregateRating);
 if(path!=='/'&&path!=='/th')assert.equal(ofType('BreadcrumbList').length,1,path);
 const menu=ofType('Menu');
 assert.equal(menu.length,path.endsWith('/menu')?1:0,path);
 if(menu.length){
   menuCount++;
   const items=menu[0].hasMenuSection.hasMenuItem;
   assert.equal(items.length,6);
   for(const p of items){
     assert.ok(doc.includes(p.name)&&doc.includes(p.offers.price.toLocaleString('en-US'))&&p.offers.priceCurrency==='THB',p.name);
     assert.ok(fs.existsSync('public'+decodeURIComponent(new URL(p.image).pathname)));
   }
 }
 for(const faq of ofType('FAQPage'))for(const q of faq.mainEntity) assert.ok(doc.includes(q.name.replaceAll("'","&#x27;")),q.name);
}
for(let n=0;n<paths.length;n+=4)await Promise.all(paths.slice(n,n+4).map(inspect));
assert.equal(menuCount,2);
console.log(paths.length,'unique pages passed metadata, language, linking and JSON-LD checks.',[...linked].filter(p=>!paths.includes(p)));
for(const agent of ['OAI-SearchBot','ChatGPT-User','Bingbot','Googlebot','PerplexityBot','Claude-SearchBot']){
 for(const path of ['/','/th/menu','/dim-sum']){
  const html=await get(path,agent);
  assert.ok(html.includes('<h1')&&html.includes('application/ld+json'),agent);
 }
 console.log(agent,'OK');
}
for(const [path,target] of [['/sitemap_index.xml','/sitemap.xml'],['/private-function','/rooms'],['/food-well-told','/atelier'],['/category/barbecue','/menu']]){
 const res=await fetch(base+path,{redirect:'manual'});
 assert.equal(res.status,308,path);
 assert.equal(new URL(res.headers.get('location'),base).pathname,target);
}
console.log('Legacy redirects passed.');
