import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const workflow=JSON.parse(readFileSync(new URL('./workflow.json',import.meta.url)));
const expected=JSON.parse(readFileSync(new URL('./examples-expected-output.json',import.meta.url)));
let items=[];
for(const node of workflow.nodes){
  if(node.type!=='n8n-nodes-base.code')continue;
  const previous=items;
  items=new Function('$input',node.parameters.jsCode)({all:()=>previous});
}
assert.equal(items.length,1);
assert.deepEqual(items[0].json,expected);
assert.equal(items[0].json.messagesSent,0);
assert.equal(workflow.active,false);
console.log('PASS: n8n code-node output matches the saved fictional-data test result.');
