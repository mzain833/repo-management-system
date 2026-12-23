import request from 'supertest';
import { app } from '../app.js';

describe('Health Check API', () => {
  it('should return API running message', async () => {
    const res = await request(app).get('/api/health');
    expect(res.statusCode).toEqual(200);
    expect(res.body.success).toEqual(true);
    expect(res.body.message).toEqual('ImpactHub API is running');
  });
});
