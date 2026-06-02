import request from 'supertest';
import app from '../app';
import { connectTestDb, closeTestDb, clearTestDb } from './setup';

beforeAll(async () => {
  await connectTestDb();
});

afterAll(async () => {
  await closeTestDb();
});

beforeEach(async () => {
  await clearTestDb();
});

describe('🏗️ Inspection API Tests', () => {
  let adminToken = '';
  let requesterToken = '';

  const adminUser = {
    name: 'Admin User',
    email: 'admin@epil.gov.in',
    password: 'password123',
    phone: '9876543210',
    role: 'Admin',
  };

  const requesterUser = {
    name: 'Requester User',
    email: 'client@client.com',
    password: 'password123',
    phone: '9876543211',
    role: 'Requester',
  };

  beforeEach(async () => {
    await request(app).post('/api/auth/register').send(adminUser);
    const adminLoginRes = await request(app).post('/api/auth/login').send({
      email: adminUser.email,
      password: adminUser.password,
    });
    adminToken = adminLoginRes.body.data.accessToken;

    await request(app).post('/api/auth/register').send(requesterUser);
    const requesterLoginRes = await request(app).post('/api/auth/login').send({
      email: requesterUser.email,
      password: requesterUser.password,
    });
    requesterToken = requesterLoginRes.body.data.accessToken;
  });

  const testInspection = {
    workName: 'Bridge Construction NH-44',
    workOrder: 'WO-2026-9081',
    division: 'Northern Division',
    subDivision: 'Subdiv-A',
    constituency: 'Constituency-3',
    jeName: 'H. S. Rawat',
    siteLocation: 'Mile 45, NH-44 highway',
    contractorName: 'BuildCorp Projects Ltd.',
    workType: 'Infrastructure Development',
    inspectionDate: '2026-06-15',
    fromTime: '09:00',
    toTime: '12:00',
    remarks: 'Check sub-structure safety compliance',
  };

  it('should allow a Requester to create an inspection request', async () => {
    const res = await request(app)
      .post('/api/inspections')
      .set('Authorization', `Bearer ${requesterToken}`)
      .send(testInspection);

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data).toHaveProperty('workName', testInspection.workName);
    expect(res.body.data).toHaveProperty('status', 'Pending');
    expect(res.body.data).toHaveProperty('requestId');
  });

  it('should reject inspection request creation with invalid time formats', async () => {
    const res = await request(app)
      .post('/api/inspections')
      .set('Authorization', `Bearer ${requesterToken}`)
      .send({ ...testInspection, fromTime: '9:00 AM' });

    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });

  it('should allow an Admin to review (approve) a pending inspection request', async () => {
    const createRes = await request(app)
      .post('/api/inspections')
      .set('Authorization', `Bearer ${requesterToken}`)
      .send(testInspection);

    const inspectionId = createRes.body.data._id;

    const reviewRes = await request(app)
      .put(`/api/inspections/${inspectionId}/review`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        status: 'Approved',
        remarks: 'All documentation looks solid. Approved for dispatch.',
      });

    expect(reviewRes.status).toBe(200);
    expect(reviewRes.body.success).toBe(true);
    expect(reviewRes.body.data).toHaveProperty('status', 'Approved');
  });

  it('should forbid a Requester from reviewing an inspection request', async () => {
    const createRes = await request(app)
      .post('/api/inspections')
      .set('Authorization', `Bearer ${requesterToken}`)
      .send(testInspection);

    const inspectionId = createRes.body.data._id;

    const reviewRes = await request(app)
      .put(`/api/inspections/${inspectionId}/review`)
      .set('Authorization', `Bearer ${requesterToken}`)
      .send({ status: 'Approved' });

    expect(reviewRes.status).toBe(403);
  });
});
