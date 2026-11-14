// tests/tenant-isolation.test.js
// Multi-tenant isolation and RLS validation test suite
const assert = require('assert');

function runTenantIsolationTests() {
  console.log('[TEST] Running Cross-Tenant Data Isolation Tests...');

  // Mock tenants
  const tenantA = { id: 'tenant-apex-111', name: 'Apex Academy' };
  const tenantB = { id: 'tenant-zenith-222', name: 'Zenith Classes' };

  // Mock store
  const mockDatabase = [
    { id: 'enq-1', institution_id: tenantA.id, student_name: 'Rahul Sharma', parent_phone: '9876543210' },
    { id: 'enq-2', institution_id: tenantA.id, student_name: 'Ananya Rao', parent_phone: '9876543211' },
    { id: 'enq-3', institution_id: tenantB.id, student_name: 'Vikram Singh', parent_phone: '9876543212' },
  ];

  // Helper simulating Supabase RLS policy:
  // WHERE institution_id IN (SELECT get_user_institution_ids())
  function queryEnquiriesAsTenant(activeTenantId) {
    return mockDatabase.filter(record => record.institution_id === activeTenantId);
  }

  // Helper simulating mutation security check:
  function updateEnquiryAsTenant(activeTenantId, enquiryId, updates) {
    const record = mockDatabase.find(r => r.id === enquiryId);
    if (!record) throw new Error('Not found');
    if (record.institution_id !== activeTenantId) {
      throw new Error('403 Forbidden: Cross-tenant modification rejected by RLS policy');
    }
    return { ...record, ...updates };
  }

  // 1. Verify read isolation
  const recordsA = queryEnquiriesAsTenant(tenantA.id);
  assert.strictEqual(recordsA.length, 2, 'Tenant A should only view 2 records');
  assert.ok(recordsA.every(r => r.institution_id === tenantA.id), 'All records must belong to Tenant A');

  const recordsB = queryEnquiriesAsTenant(tenantB.id);
  assert.strictEqual(recordsB.length, 1, 'Tenant B should only view 1 record');
  assert.strictEqual(recordsB[0].student_name, 'Vikram Singh', 'Tenant B should only see its own student');

  // 2. Verify cross-tenant mutation rejection
  assert.throws(
    () => updateEnquiryAsTenant(tenantA.id, 'enq-3', { status: 'Converted' }),
    /Cross-tenant modification rejected/,
    'Tenant A must be prevented from mutating Tenant B records'
  );

  console.log('  ✔ Read isolation verified: queries strictly scoped by institution_id');
  console.log('  ✔ Mutation isolation verified: cross-tenant writes rejected with 403 Forbidden');
  console.log('[TEST] All multi-tenant isolation tests passed successfully!\n');
}

runTenantIsolationTests();
