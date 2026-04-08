const axios = require('axios');

const BASE_URL = 'http://localhost:3000';
const ML_URL = 'http://127.0.0.1:8000';

let authToken = '';
let userId = '';
let grievanceId = '';
let petitionId = '';

const colors = {
  green: '\x1b[32m',
  red: '\x1b[31m',
  cyan: '\x1b[36m',
  yellow: '\x1b[33m',
  reset: '\x1b[0m'
};

const log = {
  test: (name) => console.log(`\n${colors.cyan}=== ${name} ===${colors.reset}`),
  pass: (msg) => console.log(`${colors.green}✓ ${msg}${colors.reset}`),
  fail: (msg) => console.log(`${colors.red}✗ ${msg}${colors.reset}`),
  info: (msg) => console.log(`${colors.yellow}ℹ ${msg}${colors.reset}`)
};

async function testLogin() {
  log.test('Login');
  try {
    const response = await axios.post(`${BASE_URL}/api/auth/login`, {
      email: 'citizen1@example.com',
      password: 'password123'
    });

    authToken = response.data.token;
    userId = response.data.user.id;

    log.pass(`Logged in as ${response.data.user.name}`);
    log.info(`User ID: ${userId}`);
    log.info(`Token: ${authToken.substring(0, 30)}...`);
  } catch (err) {
    log.fail(`Login failed: ${err.response?.data?.error || err.message}`);
    process.exit(1);
  }
}

async function testCreateGrievance() {
  log.test('Create Grievance with ML Predictions');
  try {
    const response = await axios.post(
      `${BASE_URL}/api/grievances`,
      {
        title: 'Broken street light on Main Avenue',
        description: 'The street light at the corner of Main Avenue and 5th Street has been out for 2 weeks causing serious safety issues at night',
        location: { area: 'Downtown', city: 'Springfield' }
      },
      { headers: { Authorization: `Bearer ${authToken}` } }
    );

    grievanceId = response.data._id;
    const pred = response.data.mlPredictions;

    log.pass('Grievance created successfully');
    log.info(`ID: ${grievanceId}`);
    log.info(`Title: ${response.data.title}`);
    log.info(`Status: ${response.data.status}`);
    log.info(`ML Category: ${pred.category.predicted} (${(pred.category.confidence * 100).toFixed(1)}%)`);
    log.info(`ML Priority: ${pred.priority.predicted} (${(pred.priority.confidence * 100).toFixed(1)}%)`);
    log.info(`ML Department: ${pred.department.predicted}`);
    log.info(`Has Duplicates: ${pred.duplicateScore.hasDuplicates}`);
  } catch (err) {
    log.fail(`Create grievance failed: ${err.response?.data?.error || err.message}`);
  }
}

async function testListGrievances() {
  log.test('List Grievances');
  try {
    const response = await axios.get(`${BASE_URL}/api/grievances?page=1&limit=10`, {
      headers: { Authorization: `Bearer ${authToken}` }
    });

    log.pass(`Retrieved ${response.data.grievances.length} grievances`);
    log.info(`Total: ${response.data.pagination.total_items}`);
    log.info(`Pages: ${response.data.pagination.total_pages}`);

    response.data.grievances.slice(0, 3).forEach((g, i) => {
      log.info(`  ${i + 1}. ${g.title} [${g.status}]`);
    });
  } catch (err) {
    log.fail(`List grievances failed: ${err.response?.data?.error || err.message}`);
  }
}

async function testGetGrievance() {
  log.test('Get Single Grievance');
  try {
    const response = await axios.get(`${BASE_URL}/api/grievances/${grievanceId}`, {
      headers: { Authorization: `Bearer ${authToken}` }
    });

    log.pass('Retrieved grievance details');
    log.info(`Title: ${response.data.title}`);
    log.info(`Status: ${response.data.status}`);
    log.info(`Priority: ${response.data.priority}`);
    log.info(`Category: ${response.data.category}`);
  } catch (err) {
    log.fail(`Get grievance failed: ${err.response?.data?.error || err.message}`);
  }
}

async function testUpdateGrievance() {
  log.test('Update Grievance');
  try {
    const response = await axios.patch(
      `${BASE_URL}/api/grievances/${grievanceId}`,
      { status: 'Under Review', priority: 'critical' },
      { headers: { Authorization: `Bearer ${authToken}` } }
    );

    log.pass('Grievance updated');
    log.info(`New Status: ${response.data.status}`);
    log.info(`New Priority: ${response.data.priority}`);
  } catch (err) {
    log.fail(`Update grievance failed: ${err.response?.data?.error || err.message}`);
  }
}

async function testCreatePetition() {
  log.test('Create Petition');
  try {
    const response = await axios.post(
      `${BASE_URL}/api/petitions`,
      {
        title: 'Improve Public Transportation System',
        description: 'The current public transportation is unreliable and overcrowded',
        background: 'Many citizens spend over 2 hours commuting daily',
        successStatement: 'Increase bus frequency to every 15 minutes',
        category: 'Infrastructure',
        target_signatures: 500,
        tags: ['transport', 'infrastructure']
      },
      { headers: { Authorization: `Bearer ${authToken}` } }
    );

    petitionId = response.data._id;

    log.pass('Petition created');
    log.info(`ID: ${petitionId}`);
    log.info(`Title: ${response.data.title}`);
    log.info(`Target: ${response.data.target_signatures} signatures`);
    log.info(`Status: ${response.data.status}`);
  } catch (err) {
    log.fail(`Create petition failed: ${err.response?.data?.error || err.message}`);
  }
}

async function testListPetitions() {
  log.test('List Petitions');
  try {
    const response = await axios.get(`${BASE_URL}/api/petitions?page=1&limit=10`);

    log.pass(`Retrieved ${response.data.petitions.length} petitions`);
    log.info(`Total: ${response.data.pagination.total_items}`);

    response.data.petitions.slice(0, 3).forEach((p, i) => {
      log.info(`  ${i + 1}. ${p.title} [${p.status}]`);
    });
  } catch (err) {
    log.fail(`List petitions failed: ${err.response?.data?.error || err.message}`);
  }
}

async function testSignPetition() {
  log.test('Sign Petition');
  try {
    const response = await axios.post(
      `${BASE_URL}/api/petitions/${petitionId}/sign`,
      {
        email: 'signer@example.com',
        full_name: 'John Signer'
      },
      { headers: { Authorization: `Bearer ${authToken}` } }
    );

    log.pass('Signed petition successfully');
    log.info(`Current Signatures: ${response.data.petition_progress.current_signatures}`);
    log.info(`Progress: ${response.data.petition_progress.progress_percent}%`);
  } catch (err) {
    log.fail(`Sign petition failed: ${err.response?.data?.error || err.message}`);
  }
}

async function testGetPetition() {
  log.test('Get Single Petition');
  try {
    const response = await axios.get(`${BASE_URL}/api/petitions/${petitionId}`);

    log.pass('Retrieved petition');
    log.info(`Title: ${response.data.title}`);
    log.info(`Signatures: ${response.data.current_signatures}/${response.data.target_signatures}`);
    log.info(`Progress: ${response.data.progress_percent}%`);
  } catch (err) {
    log.fail(`Get petition failed: ${err.response?.data?.error || err.message}`);
  }
}

async function testMLHealth() {
  log.test('ML Service Health');
  try {
    const response = await axios.get(`${ML_URL}/health`, { timeout: 3000 });
    log.pass(`ML Service is healthy`);
    log.info(`Status: ${response.data.status}`);
  } catch (err) {
    log.fail(`ML Service unreachable: ${err.message}`);
  }
}

async function testMLMetrics() {
  log.test('ML Service Metrics');
  try {
    const response = await axios.get(`${ML_URL}/metrics`, { timeout: 3000 });
    log.pass('Retrieved ML metrics');
    log.info(`Models: ${Object.keys(response.data).join(', ')}`);
  } catch (err) {
    log.fail(`Fetch metrics failed: ${err.message}`);
  }
}

async function runTests() {
  console.log(`\n${colors.cyan}╔════════════════════════════════════════╗${colors.reset}`);
  console.log(`${colors.cyan}║   GPMS API TEST SUITE                   ║${colors.reset}`);
  console.log(`${colors.cyan}╚════════════════════════════════════════╝${colors.reset}\n`);

  await testLogin();
  await testCreateGrievance();
  await testListGrievances();
  await testGetGrievance();
  await testUpdateGrievance();
  await testCreatePetition();
  await testListPetitions();
  await testSignPetition();
  await testGetPetition();
  await testMLHealth();
  await testMLMetrics();

  console.log(`\n${colors.cyan}╔════════════════════════════════════════╗${colors.reset}`);
  console.log(`${colors.cyan}║   ALL TESTS COMPLETED                  ║${colors.reset}`);
  console.log(`${colors.cyan}╚════════════════════════════════════════╝${colors.reset}\n`);
  process.exit(0);
}

runTests().catch(err => {
  log.fail(`Test suite error: ${err.message}`);
  process.exit(1);
});
