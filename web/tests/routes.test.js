const request = require('supertest');
const app = require('../app');

describe('API Endpoints', () => {
  
  describe('GET /', () => {
    it('should return status 200', async () => {
      const res = await request(app).get('/');
      
      expect(res.statusCode).toBe(200);
    });
  });

  describe('GET /ice-flakes', () => {
    it('should return a static json response with status 201', async () => {
      const res = await request(app).get('/ice-flakes');

      // 1. Check status code first for better error logging
      expect(res.statusCode).toBe(201);
      
      // 2. Ensure the content type is JSON
      expect(res.headers['content-type']).toMatch(/json/);

      // 3. Match the body
      expect(res.body).toEqual({
        resource: 'ice-flakes',
        count: 205,
        shape: 'circle'
      });
    });
  });
  
});
