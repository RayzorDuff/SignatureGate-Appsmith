// Draft Appointments page: account binding, role views, guest links and uncertain writes. Synthetic data only.
import fs from 'node:fs';import assert from 'node:assert/strict';
import {compileAppsmithCollection} from '../scripts/appsmith-js-object.mjs';
const root=new URL('../pages/Appointments/',import.meta.url),read=p=>fs.readFileSync(new URL(p,root),'utf8');
const source=read('jsobjects/appointmentFlows/appointmentFlows.js');
const future='2099-01-02T15:00:00Z',link='https://schedule.example.invalid/synthetic/cancel';
function setup({email='Synthetic@example.invalid',active=true,staff=false}={}) {
 const alerts=[],opened=[],writes=[];
 const query=run=>{const q={data:undefined,runs:0,async run(p){q.runs++;q.data=await run(p);return q.data;}};return q;};
 const c={console,setTimeout:fn=>fn(),appsmith:{user:{email},store:{}},storeValue:async(k,v)=>{c.appsmith.store[k]=v;},showAlert:(t,k)=>alerts.push([t,k]),navigateTo:async(...a)=>opened.push(a),
  qAppointmentAccess:query(async()=>[{account_active:active,is_staff:staff}]),
  qMyAppointments:query(async()=>[{appointment_id:'a',starts_at:future,ends_at:future,status:'scheduled',is_upcoming:true,cancel_url:link,reschedule_url:null}]),
  qStaffAppointments:query(async()=>[{appointment_id:'b',participant_name:'Synthetic Person',starts_at:future,ends_at:future,status:'scheduled',is_upcoming:false,can_record_attendance:true,cancel_url:link}]),
  qRecordAttendance:query(async p=>{writes.push(p);return [{changed:true}];}),
  tblMyAppointments:{selectedRow:{appointment_id:'a'}},tblStaffAppointments:{selectedRow:{appointment_id:'b',can_record_attendance:true}},selAttendance:{selectedOptionValue:'attended'}};
 c.flows=compileAppsmithCollection(source,'appointmentFlows').runInNewContext(c);return {c,alerts,opened,writes};
}
{ // A participant sees only their own list; the staff query never runs.
 const {c,opened,alerts,writes}=setup();assert.deepEqual([...c.flows.mine()],[]);await c.flows.initialize();
 assert.equal(c.flows.mine()[0].status,'Scheduled');assert.equal(c.flows.mine()[0].can_cancel,true);assert.equal(c.flows.mine()[0].can_reschedule,false);
 assert.ok(!JSON.stringify(c.flows.mine()).includes('https:'),'guest link placed in the table');
 assert.equal(c.qStaffAppointments.runs,0);assert.equal(c.flows.staff().length,0);
 await c.flows.recordAttendance();assert.equal(writes.length,0);
 await c.flows.openBooking('cancel_url');assert.equal(opened[0][0],link);assert.equal(opened[0][2],'NEW_WINDOW');
 await c.flows.openBooking('reschedule_url');assert.equal(opened.length,1);assert.equal(alerts.at(-1)[1],'warning');
 c.qMyAppointments.data[0].cancel_url='javascript:alert(1)';await c.flows.openBooking('cancel_url');assert.equal(opened.length,1);
 c.appsmith.user.email='other@example.invalid';assert.equal(c.flows.mine().length,0,'rows kept after the account changed');
}
{ // No linked account: an explanation and no appointment reads.
 const {c}=setup({active:false});await c.flows.initialize();assert.match(c.flows.message(),/still book without signing in/);assert.equal(c.qMyAppointments.runs,0);
}
{ // A failed read is an error, not an empty history.
 const {c}=setup();c.qMyAppointments.run=async()=>{throw Error('synthetic');};await c.flows.initialize();assert.match(c.flows.message(),/could not be loaded/);assert.equal(c.flows.isReady(),false);
}
{ // Staff: no guest links, one write, and truthful messages after a failed save or refresh.
 const {c,alerts,writes}=setup({staff:true});await c.flows.initialize();
 assert.equal(c.flows.staff()[0].status,'Past');assert.ok(!JSON.stringify(c.flows.staff()).includes('https:'));
 await c.flows.recordAttendance();assert.equal(writes[0].attendance,'attended');assert.equal(alerts.at(-1)[1],'success');
 c.selAttendance.selectedOptionValue='clear';await c.flows.recordAttendance();assert.equal(writes[1].attendance,null);
 c.appsmith.store.appointment_busy=true;await c.flows.recordAttendance();assert.equal(writes.length,2);c.appsmith.store.appointment_busy=false;
 c.qStaffAppointments.run=async()=>{throw Error('synthetic');};await c.flows.recordAttendance();assert.match(alerts.at(-1)[0],/do not repeat/);assert.equal(writes.length,3);
 c.qRecordAttendance.run=async()=>{throw Error('synthetic');};await c.flows.recordAttendance();assert.equal(alerts.at(-1)[1],'error');assert.equal(c.appsmith.store.appointment_busy,false);
}
const registry=JSON.parse(fs.readFileSync(new URL('../navigation/registry.json',import.meta.url),'utf8'));
assert.ok(registry.unlistedPages.includes('Appointments'),'keep this draft out of the menu until its backend is accepted');
// Fixed layout: everything starts below the shared menu and nothing overlaps.
const boxes=fs.readdirSync(new URL('widgets/',root)).map(f=>JSON.parse(read('widgets/'+f)));
for(const a of boxes)for(const b of boxes)if(a.widgetName<b.widgetName)assert.ok(a.bottomRow<=b.topRow||b.bottomRow<=a.topRow||a.rightColumn<=b.leftColumn||b.rightColumn<=a.leftColumn,a.widgetName+' overlaps '+b.widgetName);
console.log('PASS draft Appointments page: account binding, role views, guest links, uncertain writes, unlisted route and layout');
