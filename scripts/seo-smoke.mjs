import assert from 'node:assert/strict';

const origin = (process.env.SEO_TEST_ORIGIN || 'http://localhost:3000').replace(/\/$/, '');
const canonicalOrigin = 'https://thanukaellepola.com';
const agents = ['Googlebot','Bingbot','OAI-SearchBot','Claude-SearchBot','PerplexityBot'];
async function get(path, agent = 'SEO-Smoke-Test') {
  const res = await fetch(origin + path, {headers:{'user-agent':agent}, redirect:'manual'});
  assert.equal(res.status, 200, path + ' (' + agent + ') returned ' + res.status);
  return res.text();
}
function attr(tag, key) {
  return tag.match(new RegExp('\\b'+key+'\\s*=\\s*["\\x27]([^"\\x27]*)["\\x27]', 'i'))?.[1];
}
function tags(html, name) {
  return [...html.matchAll(new RegExp('<'+name+'\\b[^>]*>','gi'))].map(x=>x[0]);
}
const root = await fetch(origin + '/', {redirect:'manual'});
assert.ok([301,308].includes(root.status),'Root should redirect permanently to the canonical homepage');
assert.equal(new URL(root.headers.get('location'),origin).pathname,'/en','Root canonical redirect mismatch');
const robots = await get('/robots.txt');
for(const agent of agents) assert.ok(robots.includes('User-Agent: '+agent), 'Missing explicit crawler rule: '+agent);
assert.match(robots,/Sitemap:\s*https:\/\/thanukaellepola\.com\/sitemap\.xml/i);
assert.match(robots,/Disallow:\s*\/private\//i);
const xml=await get('/sitemap.xml');
const urls=[...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
assert.equal(new Set(urls).size,urls.length,'Duplicate sitemap entries');
assert.ok(urls.length>=22,'Expected at least 22 public pages and articles');
assert.ok(!urls.some(u=>u.endsWith('/privacy')),'Noindex page in sitemap');
assert.ok(urls.includes(canonicalOrigin+'/en/about'),'Biography missing from sitemap');
const projectUrls = urls.filter(u=>u.startsWith(canonicalOrigin+'/en/projects/'));
assert.equal(projectUrls.length,11,'Missing or unexpected public project pages');
const expertisePaths = ['ai-engineer','data-scientist','ai-architect','machine-learning-engineer','full-stack-developer'].map(slug=>'/en/'+slug);
for(const path of expertisePaths) assert.ok(urls.includes(canonicalOrigin+path),'Expertise missing from sitemap: '+path);
const titles = new Set();
for(const url of urls){
  assert.ok(url.startsWith(canonicalOrigin+'/en'),'Unexpected sitemap origin or locale');
  const path=new URL(url).pathname;
  const html=await get(path);
  const canon=tags(html,'link').filter(t=>attr(t,'rel')==='canonical').map(t=>attr(t,'href'));
  assert.deepEqual(canon,[url],path+' canonical mismatch');
  const title=html.match(/<title>(.*?)<\/title>/is)?.[1];
  assert.ok(title && !titles.has(title),path+' missing or duplicated title');
  titles.add(title);
  assert.ok((title.match(/Thanuka Ellepola/gi)||[]).length <= 1,path+' repeated personal name in title');
  const meta=tags(html,'meta');
  assert.ok(meta.some(t=>attr(t,'name')==='description'&&attr(t,'content')),path+' lacks description');
  assert.ok(!meta.some(t=>['robots','googlebot'].includes(attr(t,'name'))&&/noindex/i.test(attr(t,'content')||'')),path+' unexpectedly noindex');
  assert.equal(meta.find(t=>attr(t,'property')==='og:url') && attr(meta.find(t=>attr(t,'property')==='og:url'),'content'),url,path+' Open Graph URL mismatch');
  const markup=html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'').replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,'');
  const main=markup.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1];
  assert.ok(main && /<h1\b/i.test(main),path+' no server-rendered main heading');
  assert.ok(main.replace(/<[^>]*>/g,'').trim().length>100,path+' lacks real server-rendered text');
  for(const m of html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) JSON.parse(m[1]);
  if(path==='/en'){
    assert.match(main,/<h1\b[^>]*>[\s\S]*?Thanuka Ellepola[\s\S]*?<\/h1>/i,'Homepage name not present in main heading');
    assert.match(html,/"alternateName":"Thanuka"/,'Missing short-name entity alias');
    assert.match(markup,/href="\/en\/about"/,'Homepage does not link to biography');
  }
  if(path==='/en/about'){
    assert.match(main,/<h1\b[^>]*>About Thanuka Ellepola<\/h1>/i,'Biography heading missing');
    assert.match(html,/"@type":"ProfilePage"/,'Biography lacks profile structured data');
    assert.match(html,/"mainEntity":\{"@id":"https:\/\/thanukaellepola\.com\/en#person"\}/,'Profile must identify the portfolio owner');
  }
  if(path==='/en'||path==='/en/about'){
    for(const rolePath of expertisePaths) assert.ok(tags(markup,'a').some(t=>attr(t,'href')===rolePath),'Missing expertise navigation: '+rolePath);
  }
  if(expertisePaths.includes(path)){
    assert.match(main,/Technical focus/);
    assert.match(main,/Selected project evidence/);
    assert.match(main,/Technical articles/);
    assert.match(main,/Sri Lanka/);
    const links=tags(main,'a').map(t=>attr(t,'href'));
    assert.ok(new Set(links.filter(h=>h?.startsWith('/en/projects/'))).size>=3,path+' lacks project evidence links');
    assert.ok(new Set(links.filter(h=>h?.startsWith('/en/blog/'))).size>=3,path+' lacks article links');
    for(const href of links.filter(h=>h?.startsWith('/en/projects/')||h?.startsWith('/en/blog/'))) assert.ok(urls.includes(canonicalOrigin+href),'Expertise page links to a non-public URL: '+href);
  }
  if(path==='/en/projects'){
    for(const url of projectUrls) assert.ok(tags(markup,'a').some(t=>attr(t,'href')===new URL(url).pathname),'Missing link to '+url);
    assert.ok(!/Impacts\.\s*Impacts\./i.test(main),'Repeated project heading');
  }
  if(path.startsWith('/en/projects/')){
    assert.match(main,/The challenge/);
    assert.match(main,/The solution/);
    assert.match(main,/Reported impact/);
    assert.match(html,/"@type":"CreativeWork"/);
  }
  // Strict checks for new content run against a preview/local build. The live
  // workflow enables these after the SEO rollout has been verified.
  if(process.env.SEO_EVIDENCE_CHECK==='1'){
    if(path==='/en/blog/healthcare-rcm-payment-prediction'){
      assert.match(title,/Healthcare Revenue Forecasting/);
      assert.match(main,/How to validate a predictive payment model before deployment/);
      assert.ok(tags(main,'a').some(t=>attr(t,'href')==='/en/projects/healthcare-payment-forecasting'),'Missing reciprocal case-study link');
      assert.match(main,/0\.0016033/);
      assert.match(main,/0\.1246/);
      assert.match(main,/chart data/,'Chart values must exist in server HTML');
    }
    if(path==='/en/projects/healthcare-payment-forecasting'){
      assert.match(main,/Predictive payment model results/);
      assert.match(main,/0\.9191/);
      assert.match(main,/0\.1246/);
      assert.ok(tags(main,'a').some(t=>attr(t,'href')==='/en/blog/healthcare-rcm-payment-prediction'),'Missing reciprocal article link');
    }
  }
  if(path.startsWith('/en/blog/')){
    assert.match(html,/"@type":"BlogPosting"/,path+' lacks article structured data');
    if(!path.endsWith('/monday-com-graphql-data-auditor')) {
      assert.ok(tags(main,'a').some(t=>expertisePaths.includes(attr(t,'href'))),path+' lacks related expertise link');
    }
    assert.ok(tags(markup,'a').some(t=>attr(t,'rel')==='author'&&attr(t,'href')==='/en/about'),path+' missing visible author biography link');
  }
  console.log('PASS',path);
}
for(const agent of agents){
  const html=await get('/en',agent);
  const markup=html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'');
  assert.match(markup,/<main\b/i,agent+' missing main HTML');
  assert.match(markup,/<h1\b/i,agent+' missing heading');
}
const privacy=await get('/en/privacy');
assert.ok(tags(privacy,'meta').some(t=>attr(t,'name')==='robots'&&/noindex/i.test(attr(t,'content')||'')),'Privacy must remain noindex');
for(const slug of ['financial-sector-risk-analytics-pipeline','reproducible-macroeconomic-forecasting']){
  const res=await fetch(origin+'/en/blog/'+slug,{redirect:'manual'});
  assert.equal(res.status,404,'Blocked article exposed: '+slug);
}
const missingProject = await fetch(origin+'/en/projects/not-a-real-project',{redirect:'manual'});
assert.equal(missingProject.status,404,'Unknown case study must return 404');
if(process.env.SEO_LEGACY_CHECK==='1'){
  for(const host of ['thanukaellepola.careers','www.thanukaellepola.careers']){
    const res=await fetch('https://'+host+'/en/projects',{redirect:'manual'});
    assert.ok([301,308].includes(res.status),'Missing permanent redirect: '+host);
    assert.equal(res.headers.get('location'),canonicalOrigin+'/en/projects');
  }
}
console.log('SEO smoke checks passed for '+urls.length+' URLs and '+agents.length+' crawler identities.');
