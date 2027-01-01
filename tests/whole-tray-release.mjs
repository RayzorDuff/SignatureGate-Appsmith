// Actual Sacrament Release controller and table binding with synthetic, non-controlled rows (SignatureGate #61).
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const page = path => fs.readFileSync(new URL('../pages/Sacrament%20Release/' + path, import.meta.url), 'utf8');
const flows = page('jsobjects/releaseFlows/releaseFlows.js').replace('export default', '(') .replace(/;?\s*$/, ')');

async function issue(product, {agreement = true, reviewer = false, notes = '', granted = true, shipError = null, recordError = null} = {}) {
  const calls = [];
  const context = {
    selMember: {selectedOptionValue: 'member'}, selFacilitator: {selectedOptionValue: 'practitioner'},
    tblProducts: {selectedRow: product}, inpNotes: {text: notes},
    appsmith: {store: {facilitator_is_reviewer: reviewer}, URL: {}, mode: 'EDIT', user: {email: 'synthetic@example.invalid'}},
    navigationLabels: {text: value => value}, qTerminology: {data: []},
    showAlert: () => {}, storeValue: async () => {},
    qAuditLogInsert: {run: async entry => { calls.push(['audit', entry.action]); }},
    qReleaseMemberActive: {run: async () => [{is_active: true}]},
    qGateCheckAgreement: {run: async () => agreement ? [{member_agreement_id: 'agreement'}] : []},
    qAccessibleStorageLocations: {run: async () => granted ? [{storage_location_name: 'Synthetic Store'}] : []},
    apiMarkProductShipped: {run: async () => { calls.push(['ship']); if (shipError) throw new Error(shipError); }},
    qCreateRelease: {run: async params => { calls.push(['record', params]); if (recordError) throw new Error(recordError); return [{release_id: 'release'}]; }},
    apiListAvailableProducts: {run: async () => {}}
  };
  const releaseFlows = vm.runInNewContext(flows, context);
  context.releaseFlows = releaseFlows;
  try { await releaseFlows.issueRelease(); } catch (error) { assert.equal(error.message, shipError ?? recordError); }
  return calls.filter(c => c[0] !== 'audit' || c[1] !== 'release.attempt');
}

const tray = {mushroomprocess_product_id: 'synthetic-tray', storage_location: 'Synthetic Store', unit: 'tray', net_weight_g: 453.59};
const pack = {mushroomprocess_product_id: 'synthetic-pack', storage_location: 'Synthetic Store', unit: 'g', net_weight_g: 28};

let calls = await issue(tray);
assert.deepEqual(calls.map(c => c[0]), ['ship', 'record']);
assert.deepEqual([calls[1][1].quantity, calls[1][1].unit, calls[1][1].net_weight_g], [1, 'tray', 454]);
calls = await issue(pack);
assert.deepEqual([calls[1][1].quantity, calls[1][1].unit, calls[1][1].net_weight_g], [1, 'g', 28]);
for (const empty of [null, '', 0]) assert.equal((await issue({...tray, net_weight_g: empty}))[1][1].net_weight_g, null);

assert.deepEqual(await issue(tray, {agreement: false}), [], 'no agreement, no shipment or record');
assert.deepEqual(await issue(tray, {agreement: false, reviewer: true}), [], 'override still needs notes');
assert.deepEqual(await issue(tray, {granted: false}), [], 'ungranted location stays denied');
assert.deepEqual((await issue(tray, {shipError: 'tray_not_eligible'})).map(c => c[0]), ['ship'], 'a refused shipment records no release');

const failed = await issue(tray, {recordError: 'connection lost'});
assert.deepEqual(failed.map(c => c[0]), ['ship', 'record', 'audit'], 'one attempt, no automatic retry or reversal');
assert.equal(failed[2][1], 'release.record_failed');

// Actual void controller: a stale row can never restock, and a skipped restock is reported.
const member = fs.readFileSync(new URL('../pages/Member%20Functions/jsobjects/memberProfile/memberProfile.js', import.meta.url), 'utf8')
  .replace('export default', '(').replace(/;?\s*$/, ')');
async function voidRelease(status, {restocked = true} = {}) {
  const calls = [], alerts = [];
  const context = {
    qMemberWriteAccess: {run: async () => [{allowed: true}]},
    qPageAccess: {run: async () => [{is_document_reviewer: true}]},
    qMemberReleases: {data: status ? [{release_id: 'release', status}] : [], run: async () => {}},
    apiMarkProductUnShipped: {run: async () => { calls.push('unship'); return {restocked}; }},
    qVoidRelease: {run: async () => { calls.push('void'); return [{release_id: 'release'}]; }},
    qAuditLogInsert: {run: async () => {}},
    navigationLabels: {text: value => value}, showAlert: message => { alerts.push(message); },
    appsmith: {store: {}, URL: {}, user: {email: 'synthetic@example.invalid'}}
  };
  const profile = vm.runInNewContext(member, context);
  profile.auditLog = async () => {};
  await profile.voidRelease('release', 'sacrament_release', '', 'synthetic-pack', '', 'Synthetic Store');
  return {calls, alerts: alerts.join('\n')};
}
assert.deepEqual((await voidRelease('issued')).calls, ['unship', 'void']);
assert.deepEqual((await voidRelease('voided')).calls, []);
assert.deepEqual((await voidRelease(null)).calls, []);
assert.match((await voidRelease('issued', {restocked: false})).alerts, /Inventory was not moved/);
assert.match(page('../Member%20Functions/queries/qVoidRelease/qVoidRelease.txt'), /AND status <> 'voided'/);

const table = JSON.parse(page('widgets/tblProducts.json'));
const binding = table.primaryColumns.release_form.computedValue.slice(2, -2);
assert.deepEqual(Array.from(vm.runInNewContext(binding, {tblProducts: {processedTableData:
  [{release_form: 'fresh_tray'}, {release_form: 'freezer_tray'}, {release_form: 'package'}, {}]}})),
  ['Entire fresh tray', 'Entire freezer tray', 'Package', 'Package']);
console.log('PASS whole-tray release: one tray unit, packaged unchanged, denials record nothing, failed record is surfaced, stale void never restocks');
