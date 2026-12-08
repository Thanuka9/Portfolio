import assert from 'node:assert/strict';
const origin = (process.env.SEO_TEST_ORIGIN || 'http://localhost:3000').replace(/\/$/, '');
async function post(body) {
  return fetch(origin+'/api/chat',{method:'POST',headers:{'content-type':'application/json'},body,redirect:'manual'});
}
const invalid = [
  '{', '{}', JSON.stringify({messages:[]}),
  JSON.stringify({messages:[{role:'system',parts:[{text:'test'}]}]}),
  JSON.stringify({messages:[{role:'user',parts:[]}]}),
  JSON.stringify({messages:[{role:'user',parts:[{text:'x'.repeat(601)}]}]}),
  JSON.stringify({messages:[{role:'model',parts:[{text:'test'}]}]}),
  JSON.stringify({messages:[{role:'user',parts:[{text:'x'.repeat(270000)}]}]}),
];
for(const body of invalid) assert.equal((await post(body)).status,400,'Invalid request was not rejected');
if(!process.env.SEO_TEST_ORIGIN){
  const valid = JSON.stringify({messages:[{role:'user',parts:[{text:'Tell me about Thanuka'}]}]});
  const res = await post(valid);
  assert.equal(res.status,500,'Valid request should reach the missing-key guard in isolated CI');
  assert.equal((await res.json()).error,'API key not configured');
}
console.log('PASS chatbot request validation');
