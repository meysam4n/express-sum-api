const request = require('supertest');
const app = require('../index');

describe('POST /sum', () => {
  it('returns correct sum for valid input', async () => {
    const res = await request(app)
      .post('/sum')
      .send({ numbers: [1, 2, 3, 4.5, -5] })
      .expect('Content-Type', /json/)
      .expect(200);

    expect(res.body).toEqual({
      sum: 5.5,
      count: 5,
      numbers: [1, 2, 3, 4.5, -5]
    });
  });

  it('handles empty array', async () => {
    const res = await request(app).post('/sum').send({ numbers: [] }).expect(200);
    expect(res.body.sum).toBe(0);
    expect(res.body.count).toBe(0);
  });

  it('returns 400 when "numbers" is missing', async () => {
    await request(app).post('/sum').send({}).expect(400);
  });

  it('returns 400 when "numbers" is not an array', async () => {
    await request(app).post('/sum').send({ numbers: 123 }).expect(400);
  });

  it('returns 400 when any value is not a number', async () => {
    await request(app)
      .post('/sum')
      .send({ numbers: [1, 2, "hello", null, NaN] })
      .expect(400);
  });
});