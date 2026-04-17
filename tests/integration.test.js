const request = require('supertest');
const express = require('express');
const routes = require('../routes/index');
const prisma = require('../utils/prisma.util');

const app = express();
app.use(express.json());
app.use('/api', routes); // Using /api to match index.js mount

describe('API Integration Tests', () => {
  let token;
  const testEmail = `test_${Date.now()}@example.com`;
  const testPassword = 'password123';

  // Ensure DB connection and cleanup
  afterAll(async () => {
    await prisma.user.deleteMany({ where: { email: testEmail } });
    await prisma.$disconnect();
  });

  it('should register a new user', async () => {
    const res = await request(app)
      .post('/api/v1/auth/register')
      .send({ email: testEmail, password: testPassword });
    
    expect(res.statusCode).toEqual(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.token).toBeDefined();
    token = res.body.data.token; // Save token for future requests
  });

  it('should login the user', async () => {
    const res = await request(app)
      .post('/api/v1/auth/login')
      .send({ email: testEmail, password: testPassword });
    
    expect(res.statusCode).toEqual(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.token).toBeDefined();
  });

  it('should create a daily snapshot', async () => {
    const res = await request(app)
      .post('/api/v1/snapshot')
      .set('Authorization', `Bearer ${token}`)
      .send({
        moodScore: 8,
        stressLevel: 4,
        workOutputPct: 80,
        interpersonalQuality: 7,
        socialTimeMin: 45,
        medicalCondition: 'good',
        symptoms: '',
        medicationTaken: false
      });
    
    expect(res.statusCode).toEqual(200);
    expect(res.body.success).toBe(true);
  });

  it('should trigger integration mock for health', async () => {
    const res = await request(app)
      .post('/api/v1/integrations/health')
      .set('Authorization', `Bearer ${token}`);
    
    expect(res.statusCode).toEqual(200);
    expect(res.body.success).toBe(true);
  });

  it('should compute life scores successfully', async () => {
    const res = await request(app)
      .post('/api/v1/scores/compute')
      .set('Authorization', `Bearer ${token}`);
    
    expect(res.statusCode).toEqual(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.states.physical).toBeDefined();
    expect(res.body.data.states.mental).toBeDefined();
    expect(res.body.data.bottleneck).toBeDefined();
    expect(res.body.data.recommendations).toBeDefined();
  });
});
