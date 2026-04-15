const { expect } = require('chai');
const request = require('request');
const { app, add } = require('../server');

const PORT = 3000;
const BASE_URL = `http://localhost:${PORT}`;

describe('add() – calculation function', () => {

  it('should return the correct sum of two positive numbers', () => {
    expect(add(3, 7)).to.equal(10);
  });

  it('should return the correct sum when one operand is negative', () => {
    expect(add(-5, 5)).to.equal(0);
  });

  it('should return NaN when a non-numeric argument is supplied', () => {
    expect(add('abc', 5)).to.be.NaN;
  });

  it('should handle floating-point numbers correctly', () => {
    expect(add(0.1, 0.2)).to.be.closeTo(0.3, 1e-9);
  });

});

describe('GET /add – REST API endpoint', () => {

  let server;

  before((done) => {
    server = app.listen(PORT, done);
  });

  after((done) => {
    server.close(done);
  });

  it('should return 200 and the correct result for valid query parameters', (done) => {
    request.get({ url: `${BASE_URL}/add?a=10&b=15`, json: true }, (err, res, body) => {
      expect(res.statusCode).to.equal(200);
      expect(body).to.have.property('result', 25);
      done();
    });
  });

  it('should return 400 when a non-numeric value is passed for "a"', (done) => {
    request.get({ url: `${BASE_URL}/add?a=hello&b=5`, json: true }, (err, res, body) => {
      expect(res.statusCode).to.equal(400);
      expect(body).to.have.property('error');
      done();
    });
  });

  it('should return 400 when both query parameters are missing', (done) => {
    request.get({ url: `${BASE_URL}/add`, json: true }, (err, res, body) => {
      expect(res.statusCode).to.equal(400);
      expect(body).to.have.property('error');
      done();
    });
  });

  it('should handle negative numbers and return the correct result', (done) => {
    request.get({ url: `${BASE_URL}/add?a=-8&b=3`, json: true }, (err, res, body) => {
      expect(res.statusCode).to.equal(200);
      expect(body).to.have.property('result', -5);
      done();
    });
  });

});
