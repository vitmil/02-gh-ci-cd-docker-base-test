const request = require('supertest');
const app = require('./index');

describe('API Endpoints', () => {
  describe('GET /', () => {
    it('should return welcome message', async () => {
      const res = await request(app).get('/');
      expect(res.statusCode).toBe(200);
      expect(res.body).toHaveProperty('message');
      expect(res.body.message).toContain('Hello');
    });

    it('should return version', async () => {
      const res = await request(app).get('/');
      expect(res.body).toHaveProperty('version');
      expect(res.body.version).toBe('1.0.0');
    });

    it('should return timestamp', async () => {
      const res = await request(app).get('/');
      expect(res.body).toHaveProperty('timestamp');
      expect(new Date(res.body.timestamp)).toBeInstanceOf(Date);
    });
  });

  describe('GET /health', () => {
    it('should return healthy status', async () => {
      const res = await request(app).get('/health');
      expect(res.statusCode).toBe(200);
      expect(res.body).toEqual({ status: 'healthy' });
    });
  });

  describe('GET /api/sum', () => {
    it('should sum two numbers', async () => {
      const res = await request(app).get('/api/sum?a=5&b=3');
      expect(res.statusCode).toBe(200);
      expect(res.body.result).toBe(8);
    });

    it('should handle missing parameters', async () => {
      const res = await request(app).get('/api/sum');
      expect(res.statusCode).toBe(200);
      expect(res.body.result).toBe(0);
    });

    it('should handle invalid parameters', async () => {
      const res = await request(app).get('/api/sum?a=foo&b=bar');
      expect(res.statusCode).toBe(200);
      expect(res.body.result).toBe(0);
    });

    it('should handle negative numbers', async () => {
      const res = await request(app).get('/api/sum?a=-5&b=3');
      expect(res.statusCode).toBe(200);
      expect(res.body.result).toBe(-2);
    });
  });
});
