// Runs the saved Appointments queries against the canonical schema. Synthetic data in an in-memory database.
import assert from 'node:assert/strict';import fs from 'node:fs';import {pathToFileURL} from 'node:url';
const [modulePath,extensionPath,schemaPath]=process.argv.slice(2);
if(!modulePath||!extensionPath||!schemaPath)throw Error('Provide PGlite, uuid-ossp and canonical schema paths');
const schema=fs.readFileSync(schemaPath,'utf8');
if(!schema.includes('application_my_appointments'))throw Error('This page needs the SignatureGate appointment_history migration (SignatureGate #50); this schema does not have it');
const {PGlite}=await import(pathToFileURL(modulePath)),{uuid_ossp}=await import(pathToFileURL(extensionPath));
const db=new PGlite({extensions:{uuid_ossp}});await db.waitReady;
async function action(name,email,params={}) {
 const bindings=[],values={"appsmith.user?.email || ''":email,'this.params.appointment_id':params.appointment_id,'this.params.attendance || null':params.attendance||null};
 const sql=fs.readFileSync(new URL('../pages/Appointments/queries/'+name+'/'+name+'.txt',import.meta.url),'utf8').replace(/{{(.*?)}}/gs,(_,e)=>{assert.ok(Object.hasOwn(values,e.trim()),'unexpected binding '+e);bindings.push(values[e.trim()]);return '$'+bindings.length;});
 return (await db.query(sql,bindings)).rows;
}
const one=async(sql,args)=>Object.values((await db.query(sql,args)).rows[0])[0];
const mail=n=>'appointments-'+n+'@example.invalid';
try {
 await db.exec(schema.replace(/^\\.*$/gm,''));
 const ids={};
 for(const [name,role] of [['guest'],['guide','practitioner'],['otherguide','practitioner'],['reviewer','document_reviewer'],['donations','donations_reviewer']]) {
  ids[name]=await one('INSERT INTO public.people(display_name) VALUES ($1) RETURNING person_id',['Synthetic '+name]);
  await db.query('INSERT INTO public.person_app_accounts(person_id,email) VALUES ($1,$2)',[ids[name],mail(name)]);
  if(role)await db.query('INSERT INTO public.person_roles(person_id,role_key,assigned_by) VALUES ($1,$2,$3)',[ids[name],role,'synthetic']);
 }
 const member=await one('INSERT INTO public.members(person_id) VALUES ($1) RETURNING member_id',[ids.guest]);
 await db.query('INSERT INTO public.member_practitioner_assignments(member_id,practitioner_person_id) VALUES ($1,$2)',[member,ids.guide]);
 const start=Date.now()-600000,iso=t=>new Date(t).toISOString();
 await db.query("SELECT public.application_ingest_appointment_event('tymeslot',$1::jsonb)",[JSON.stringify({delivery_id:'1',event_type:'scheduled',sent_at:iso(start-1e6),status_at:iso(start-1e6),host_id:'7',
  bookings:[{booking_id:'meeting:synthetic',details_current:true,starts_at:iso(start),ends_at:iso(start+3600000),type:'Synthetic session',name:'Synthetic guest',email:mail('guest'),cancel_url:'https://schedule.example.invalid/c',reschedule_url:'https://schedule.example.invalid/r'}]})]);
 const id=await one('SELECT appointment_id FROM public.appointments',[]);
 assert.equal((await action('qMyAppointments',mail('guest'))).length,0,'equal email must not link a booking');
 await db.query('UPDATE public.appointments SET participant_person_id=$1,practitioner_person_id=$2,booking_name=NULL,booking_email=NULL',[ids.guest,ids.guide]);
 const mine=await action('qMyAppointments',mail('guest').toUpperCase());assert.equal(mine.length,1);assert.equal(mine[0].cancel_url,'https://schedule.example.invalid/c');
 for(const [name,staff,rows] of [['guest',false,0],['guide',true,1],['otherguide',true,0],['reviewer',true,1],['donations',false,0]]) {
  assert.deepEqual((await action('qAppointmentAccess',mail(name)))[0],{account_active:true,is_staff:staff},name);
  const list=await action('qStaffAppointments',mail(name));assert.equal(list.length,rows,name);assert.ok(!JSON.stringify(list).includes('https:'));
 }
 assert.equal((await action('qAppointmentAccess',''))[0].account_active,false);
 const record=(name,attendance)=>action('qRecordAttendance',mail(name),{appointment_id:id,attendance});
 await assert.rejects(record('otherguide','attended'),/not available/);await assert.rejects(record('guest','attended'),/not available/);
 assert.equal((await record('guide','attended'))[0].changed,true);assert.equal((await record('guide','attended'))[0].changed,false);assert.equal((await record('guide',null))[0].changed,true);
 console.log('PASS Appointments queries: case-insensitive sign-in, unlinked booking hidden, five role views, no staff guest links and scoped attendance');
} finally {await db.close();}
