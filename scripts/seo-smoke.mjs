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
    assert.match(html,/"@type":"AboutPage"/,'Biography lacks structured data');
  }
  if(path.startsWith('/en/blog/')){
    assert.match(html,/"@type":"BlogPosting"/,path+' lacks article structured data');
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
console.log('SEO smoke checks passed for '+urls.length+' URLs and '+agents.length+' crawler identities.');
