// tests/mock/city.mock.spec.js
import { test, expect } from '@playwright/test';
import { getToken } from '../api/auth.api.js';
import { insertEncryption } from '../api/insert-encryption.api.js';
import { insertCity } from '../api/insert-city.api.js';
import { deleteCity } from '../api/delete-city.js';

const VALID_TOKEN = 'fake-token';

// Fake request: answers each endpoint by URL, no real network calls.
// Options let a test force a 500 on insert or delete.
function mockApi({ insertStatus = 200, deleteStatus = 200 } = {}) {
  const calls = [];

  const reply = (status, body) => ({
    status: () => status,
    text: async () => body,
  });

  const fakeRequest = {
    post: async (url, options = {}) => {
      calls.push({ url, options });

      if (url.includes('/api/Auth/GetToken')) return reply(200, VALID_TOKEN);
      if (url.includes('/api/Auth/Encrypt')) return reply(200, 'fake-encryption');

      // Protected endpoints reject a missing or wrong token with 401
      const authorized = options.headers?.Authorization === `Bearer ${VALID_TOKEN}`;

      if (url.includes('/api/CommonMasters/InsertCity')) {
        if (!authorized) return reply(401, 'Unauthorized');
        return insertStatus === 200
          ? reply(200, '{"id":42}')
          : reply(insertStatus, 'Server Error');
      }

      if (url.includes('/api/CommonMasters/DeleteCity')) {
        if (!authorized) return reply(401, 'Unauthorized');
        return deleteStatus === 200
          ? reply(200, '{"deleted":true}')
          : reply(deleteStatus, 'Server Error');
      }

      return reply(404, 'not mocked');
    },
  };

  return { fakeRequest, calls };
}

test.describe('City API - mocked @mock', () => {

  test('Insert City - success returns 200 and sends the token', async () => {
    const { fakeRequest, calls } = mockApi();

    const token = await getToken(fakeRequest);
    expect(token).toBe(VALID_TOKEN);

    const encryption = await insertEncryption(fakeRequest);
    expect(encryption).toBe('fake-encryption');

    const response = await insertCity(fakeRequest, token, encryption);
    expect(response.status()).toBe(200);

    // calls[2] is the insert request
    expect(calls[2].options.headers.Authorization).toBe(`Bearer ${VALID_TOKEN}`);
  });

  test('Delete City - success returns 200 and sends the token', async () => {
    const { fakeRequest, calls } = mockApi();

    const token = await getToken(fakeRequest);
    const encryption = await insertEncryption(fakeRequest);

    const response = await deleteCity(fakeRequest, token, encryption);
    expect(response.status()).toBe(200);
     console.log(response);

    // calls[2] is the delete request
    expect(calls[2].options.headers.Authorization).toBe(`Bearer ${VALID_TOKEN}`);
  });

  test('Insert City - server error returns 500', async () => {
    const { fakeRequest } = mockApi({ insertStatus: 500 });

    const token = await getToken(fakeRequest);
    const encryption = await insertEncryption(fakeRequest);

    const response = await insertCity(fakeRequest, token, encryption);
    expect(response.status()).toBe(500);
     console.log(response);
  });

  test('Delete City - server error returns 500', async () => {
    const { fakeRequest } = mockApi({ deleteStatus: 500 });

    const token = await getToken(fakeRequest);
    const encryption = await insertEncryption(fakeRequest);

    const response = await deleteCity(fakeRequest, token, encryption);
    expect(response.status()).toBe(500);
    console.log(response);
  });

  test('Insert City - bad token returns 401', async () => {
    const { fakeRequest } = mockApi();

    const encryption = await insertEncryption(fakeRequest);

    // Pass a token that the fake server does not accept
    const response = await insertCity(fakeRequest, 'bad-token', encryption);
    expect(response.status()).toBe(401);
    console.log(response);
  });

});