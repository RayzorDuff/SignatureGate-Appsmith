export default {
  state() {
    const email=String(appsmith.user?.email || "").trim().toLowerCase();
    const state=appsmith.store.appointment_access || {};
    return email && state.email===email ? state : {status:"loading"};
  },
  isReady() { return this.state().status==="ready"; },
  isStaff() { return this.isReady() && this.state().staff===true; },
  message() {
    const status=this.state().status;
    if(status==="error") return "Appointments could not be loaded. Reload the page to try again.";
    if(status==="unlinked") return "Your sign-in is not linked to a person yet. You can still book without signing in. Ask a Directory Manager to link it.";
    return this.isReady() ? "" : "Loading appointments…";
  },
  statusText(row) {
    if(row.attendance==="attended") return "Attended";
    if(row.attendance==="no_show") return "Did not attend";
    return ({requested:"Awaiting approval",scheduled:row.is_upcoming ? "Scheduled" : "Past",cancelled:"Cancelled",declined:"Declined",expired:"Request expired"})[row.status] || "Check with staff";
  },
  mine() {
    if(!this.isReady()) return [];
    return (qMyAppointments.data || []).map(row=>({appointment_id:row.appointment_id,starts:new Date(row.starts_at).toLocaleString(),ends:new Date(row.ends_at).toLocaleString(),
      appointment_type:row.appointment_type || "",with:row.practitioner_name || "",status:this.statusText(row),can_cancel:Boolean(row.cancel_url),can_reschedule:Boolean(row.reschedule_url)}));
  },
  staff() {
    if(!this.isStaff()) return [];
    return (qStaffAppointments.data || []).map(row=>({appointment_id:row.appointment_id,participant_name:row.participant_name || "",starts:new Date(row.starts_at).toLocaleString(),ends:new Date(row.ends_at).toLocaleString(),
      appointment_type:row.appointment_type || "",with:row.practitioner_name || "",status:this.statusText(row),can_record_attendance:row.can_record_attendance===true}));
  },
  async initialize() {
    const pass=`${Date.now()}-${Math.random()}`;
    await storeValue("appointment_pass",pass,false);
    await storeValue("appointment_access",{status:"loading"},false);
    for(let i=0;i<30 && !(appsmith.user?.email || "").trim();i++) await new Promise(resolve=>setTimeout(resolve,150));
    const email=String(appsmith.user?.email || "").trim().toLowerCase();
    const current=()=>pass===appsmith.store.appointment_pass && email===String(appsmith.user?.email || "").trim().toLowerCase();
    try {
      if(!email) throw new Error("Sign-in has not loaded");
      const access=(await qAppointmentAccess.run())?.[0];
      if(!current()) return;
      if(access?.account_active!==true) {await storeValue("appointment_access",{email,status:"unlinked"},false);return;}
      const staff=access.is_staff===true;
      await Promise.all([qMyAppointments.run(),staff ? qStaffAppointments.run() : Promise.resolve([])]);
      if(current()) await storeValue("appointment_access",{email,status:"ready",staff},false);
    } catch(error) {
      if(current()) await storeValue("appointment_access",{email,status:"error"},false);
    }
  },
  async openBooking(kind) {
    const id=tblMyAppointments.selectedRow?.appointment_id;
    const row=this.isReady() && id ? (qMyAppointments.data || []).find(item=>item.appointment_id===id) : null;
    const url=["cancel_url","reschedule_url"].includes(kind) ? row?.[kind] : "";
    if(!/^https:\/\//.test(url || "")) {showAlert("Select an upcoming appointment that can still be changed.","warning");return;}
    await navigateTo(url,{},"NEW_WINDOW");
  },
  async recordAttendance() {
    if(appsmith.store.appointment_busy===true) return;
    const row=tblStaffAppointments.selectedRow,value=selAttendance.selectedOptionValue;
    if(!this.isStaff() || !row?.appointment_id || row.can_record_attendance!==true || !["attended","no_show","clear"].includes(value)) {showAlert("Select an appointment that has started, then choose attendance.","warning");return;}
    let saved=false;
    await storeValue("appointment_busy",true,false);
    try {
      const rows=await qRecordAttendance.run({appointment_id:row.appointment_id,attendance:value==="clear" ? null : value});
      saved=true;
      await qStaffAppointments.run();
      showAlert(rows?.[0]?.changed===true ? "Attendance saved." : "Attendance was already recorded that way.","success");
    } catch(error) {
      showAlert(saved ? "Attendance saved, but the list did not refresh. Reload; do not repeat the change." : "Attendance could not be saved. Reload and check the appointment before trying again.",saved ? "warning" : "error");
    } finally {await storeValue("appointment_busy",false,false);}
  }
};
