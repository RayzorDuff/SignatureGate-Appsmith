import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const widget=JSON.parse(fs.readFileSync(new URL('../pages/Contributor Functions/widgets/selDonationMember.json',import.meta.url),'utf8'));
const expression=widget.defaultOptionValue.trim().slice(2,-2);
const actor={email:'reviewer@example.com',is_document_reviewer:true,is_donations_reviewer:true};
function selected({account=actor,email='reviewer@example.com',saved='__anonymous__',directory=[]}={}) {
  return vm.runInNewContext(expression,{qPageAccess:{data:account?[account]:[]},
    qMembersDirectory:{data:directory},appsmith:{user:{email},URL:{queryParams:{}},
      store:{donation_donor_selection:saved}}});
}
assert.equal(selected(),'__anonymous__','A reviewer-selected anonymous donor must survive the stored-state update');
assert.equal(selected({account:{...actor,is_document_reviewer:false,is_donations_reviewer:false}}),'');
assert.equal(selected({account:null}),'');
assert.equal(selected({email:'other@example.com'}),'','Stale access results must not preserve anonymous selection');
assert.equal(selected({saved:'member:fixture',directory:[{selection_value:'member:fixture'}]}),'member:fixture');
assert.equal(selected({saved:'member:missing'}),'');
assert.equal(selected({saved:''}),'');
console.log('PASS anonymous donor state retention and canonical actor/directory fences');
