// Every alert that names a configurable term must use the organization's words (#20).
import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const root=new URL('../',import.meta.url),read=p=>fs.readFileSync(new URL(p,root),'utf8');
const term=/\b(?:Members?|Participants?|Facilitators?|Practitioners?|Contributors?)\b/i;
// SignatureGate-Appsmith #27 is changing this file; its paper-upload messages follow after that merges.
const waiting=new Set(['Member Functions/memberProfile']);
function calls(source,name) {
 const found=[];
 for(const match of source.matchAll(new RegExp('(?<![\\w.])'+name+'\\(','g'))) {
  let depth=1,i=match.index+match[0].length,quote='';const start=i;
  for(;i<source.length&&depth;i++) {
   const c=source[i];
   if(quote) {if(c==='\\')i++;else if(c===quote)quote='';}
   else if('"\'`'.includes(c))quote=c;
   else if(c==='(')depth++;else if(c===')')depth--;
  }
  found.push(source.slice(start,i-1));
 }
 return found;
}
// Remove formatted text and record values, then look for a term in what is left.
function unformatted(call) {
 let rest=call;
 for(const inner of calls(call.replaceAll('navigationLabels.text(','format('),'format'))rest=rest.replaceAll('navigationLabels.text(','format(').replace('format('+inner+')','');
 return [...rest.matchAll(/(["'`])((?:\\.|(?!\1)[^\\])*)\1/g)].map(m=>m[2]).filter(t=>t.includes(' ')&&term.test(t));
}
assert.equal(unformatted('"The Participant is missing.","error"').length,1);
assert.equal(unformatted('navigationLabels.text(x ? "A Participant (new)" : "B Member"),"error"').length,0);
assert.equal(unformatted('ok ? navigationLabels.text("A Participant") : "No Contributor found"').length,1);
let checked=0;
for(const page of fs.readdirSync(new URL('pages/',root)))for(const name of fs.readdirSync(new URL('pages/'+page+'/jsobjects/',root))) {
 if(name==='navigationLabels'||waiting.has(page+'/'+name))continue;
 const source=read('pages/'+page+'/jsobjects/'+name+'/'+name+'.js');
 for(const call of calls(source,'showAlert')) {checked++;assert.deepEqual(unformatted(call),[],page+'/'+name);}
}
assert.ok(checked>100,'message scan found too little to be meaningful');
// Messages handed to a helper are not visible to the scan; check the review outcomes directly.
for(const [member,contributor] of [['Participant','Contributor'],['Attendee','Supporter']]) {
 const alerts=[],c={setTimeout,console,appsmith:{user:{email:'synthetic@example.invalid'},store:{}},storeValue:async(k,v)=>{c.appsmith.store[k]=v;},navigateTo:async()=>{},showAlert:text=>alerts.push(text),
  qNavigationTerminology:{data:[{concept_key:'member',singular_label:member,plural_label:member+'s',is_active:true},{concept_key:'contributor',singular_label:contributor,plural_label:contributor+'s',is_active:true}]},
  qPageAccess:{run:async()=>[{email:'synthetic@example.invalid',is_donations_reviewer:true,is_document_reviewer:true,is_directory_manager:true}]},
  tblPendingGivebutterDonations:{selectedRow:{donation_id:'synthetic',provider:'givebutter',donor_kind:'unresolved'}},inpDonationNotes:{text:''},chkGivebutterSubscribeListmonk:{isChecked:false},selDonationMember:{selectedOptionValue:'__new_individual__'}};
 for(const q of ['qPendingGivebutterDonations','qMembersDirectory'])c[q]={run:async()=>[]};
 for(const q of ['qLinkDonationToMember','qCreateMemberFromDonation'])c[q]={run:async()=>[{donation_id:'synthetic',member_id:'synthetic'}]};
 const load=(path,name)=>vm.runInNewContext(read(path).replace(/^export default/,'globalThis.'+name+'='),c);
 c.navigationLabels=load('navigation/labels.js','labels');
 const flows=load('pages/Contributor Functions/jsobjects/cashDonationFlows/cashDonationFlows.js','flows');flows.refreshDonations=async()=>[];
 await flows.linkPendingGivebutterDonation();c.selDonationMember.selectedOptionValue='synthetic';await flows.linkPendingGivebutterDonation();await flows.createMemberFromPendingDonation();
 assert.deepEqual(alerts,[contributor+' created and donation assigned.','Donation assigned to '+contributor+'.',member+' and linked '+contributor+' created.']);
}
{
 // Intake progress is formatted once, inside stage(), and its raw phase only reaches formatted alerts.
 const intake=read('pages/Intake/jsobjects/intakeFlows/intakeFlows.js');
 assert.match(intake,/const stage=message=>\{phase=message;showAlert\(navigationLabels\.text\(message\),"info"\);\}/);
 for(const call of calls(intake,'stage'))assert.ok(!call.includes('navigationLabels.text'),'formatted twice');
 for(const call of calls(intake,'showAlert'))if(/\bphase\b/.test(call))assert.ok(call.startsWith('navigationLabels.text('));
}
console.log('PASS '+checked+' alerts use configured terminology; review outcomes verified with default and alternate words');
