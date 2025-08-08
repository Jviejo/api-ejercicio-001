import request from 'supertest';
import app from '../../index';

describe('Sum API Endpoints', () => {
  describe('GET /api/sum', () => {
    it('should return the sum of two numbers', async () => {
      const response = await request(app)
        .get('/api/sum')
        .query({ a: 5, b: 3 });

      expect(response.status).toBe(200);
      expect(response.body).toEqual({
        result: 8,
        a: 5,
        b: 3
      });
    });

    it('should handle negative numbers', async () => {
      const response = await request(app)
        .get('/api/sum')
        .query({ a: -5, b: 10 });

      expect(response.status).toBe(200);
      expect(response.body).toEqual({
        result: 5,
        a: -5,
        b: 10
      });
    });

    it('should handle decimal numbers', async () => {
      const response = await request(app)
        .get('/api/sum')
        .query({ a: 3.5, b: 2.5 });

      expect(response.status).toBe(200);
      expect(response.body).toEqual({
        result: 6,
        a: 3.5,
        b: 2.5
      });
    });

    it('should return 400 when parameter "a" is missing', async () => {
      const response = await request(app)
        .get('/api/sum')
        .query({ b: 3 });

      expect(response.status).toBe(400);
      expect(response.body).toEqual({
        error: 'Both parameters "a" and "b" are required'
      });
    });

    it('should return 400 when parameter "b" is missing', async () => {
      const response = await request(app)
        .get('/api/sum')
        .query({ a: 5 });

      expect(response.status).toBe(400);
      expect(response.body).toEqual({
        error: 'Both parameters "a" and "b" are required'
      });
    });

    it('should return 400 when both parameters are missing', async () => {
      const response = await request(app)
        .get('/api/sum');

      expect(response.status).toBe(400);
      expect(response.body).toEqual({
        error: 'Both parameters "a" and "b" are required'
      });
    });

    it('should return 400 when parameter "a" is not a valid number', async () => {
      const response = await request(app)
        .get('/api/sum')
        .query({ a: 'invalid', b: 3 });

      expect(response.status).toBe(400);
      expect(response.body).toEqual({
        error: 'Parameters "a" and "b" must be valid numbers'
      });
    });

    it('should return 400 when parameter "b" is not a valid number', async () => {
      const response = await request(app)
        .get('/api/sum')
        .query({ a: 5, b: 'invalid' });

      expect(response.status).toBe(400);
      expect(response.body).toEqual({
        error: 'Parameters "a" and "b" must be valid numbers'
      });
    });
  });

  describe('POST /api/sum', () => {
    it('should return the sum of two numbers', async () => {
      const response = await request(app)
        .post('/api/sum')
        .send({ a: 5, b: 3 });

      expect(response.status).toBe(200);
      expect(response.body).toEqual({
        result: 8,
        a: 5,
        b: 3
      });
    });

    it('should handle negative numbers', async () => {
      const response = await request(app)
        .post('/api/sum')
        .send({ a: -5, b: 10 });

      expect(response.status).toBe(200);
      expect(response.body).toEqual({
        result: 5,
        a: -5,
        b: 10
      });
    });

    it('should handle decimal numbers', async () => {
      const response = await request(app)
        .post('/api/sum')
        .send({ a: 3.5, b: 2.5 });

      expect(response.status).toBe(200);
      expect(response.body).toEqual({
        result: 6,
        a: 3.5,
        b: 2.5
      });
    });

    it('should return 400 when parameter "a" is missing', async () => {
      const response = await request(app)
        .post('/api/sum')
        .send({ b: 3 });

      expect(response.status).toBe(400);
      expect(response.body).toEqual({
        error: 'Both parameters "a" and "b" are required in request body'
      });
    });

    it('should return 400 when parameter "b" is missing', async () => {
      const response = await request(app)
        .post('/api/sum')
        .send({ a: 5 });

      expect(response.status).toBe(400);
      expect(response.body).toEqual({
        error: 'Both parameters "a" and "b" are required in request body'
      });
    });

    it('should return 400 when both parameters are missing', async () => {
      const response = await request(app)
        .post('/api/sum')
        .send({});

      expect(response.status).toBe(400);
      expect(response.body).toEqual({
        error: 'Both parameters "a" and "b" are required in request body'
      });
    });

    it('should return 400 when parameter "a" is not a number', async () => {
      const response = await request(app)
        .post('/api/sum')
        .send({ a: 'invalid', b: 3 });

      expect(response.status).toBe(400);
      expect(response.body).toEqual({
        error: 'Parameters "a" and "b" must be numbers'
      });
    });

    it('should return 400 when parameter "b" is not a number', async () => {
      const response = await request(app)
        .post('/api/sum')
        .send({ a: 5, b: 'invalid' });

      expect(response.status).toBe(400);
      expect(response.body).toEqual({
        error: 'Parameters "a" and "b" must be numbers'
      });
    });
  });

  describe('Health Check', () => {
    it('should return health status', async () => {
      const response = await request(app)
        .get('/health');

      expect(response.status).toBe(200);
      expect(response.body).toEqual({
        status: 'OK',
        message: 'API is running'
      });
    });
  });
});
