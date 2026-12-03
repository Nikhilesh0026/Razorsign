import { test, expect } from '@playwright/test';

import { getToken } from '../api/auth.api.js';
import { encrypt } from '../api/encryption.api.js';
import { getCity } from '../api/city.api.js';
import { insertEncryption } from '../api/insert-encryption.api.js';
import { updateEncryption } from '../api/update-encryption.js';
import { insertCity } from '../api/insert-city.api.js';
import { updateCity } from '../api/update-city.js';
import { deleteCity } from '../api/delete-city.js';


 const expiredtkn = 'eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJua2hldG1hbGlzQHBvc3RtYW4uY29tIiwiZW1haWwiOiJua2hldG1hbGlzQHBvc3RtYW4uY29tIiwiU3RvcmFnZU5hbWUiOiIiLCJPZmZpY2VOYW1lIjoiIiwiUGFyZW50SUQiOiIwIiwiVXNlUmVzcG9uc2VDaGFjaGUiOiJubyIsIm5iZiI6MTc5NjI5MDg4NywiZXhwIjoxNzk2MjkyNjg3LCJpYXQiOjE3OTYyOTA4ODcsImlzcyI6Imh0dHBzOi8vZGVtb3Jhem9yc2lnbmFwaS5wcmFjdGljZWxlYWd1ZS5jb20vIiwiYXVkIjoiaHR0cHM6Ly9kZW1vcmF6b3JzaWduYXBpLnByYWN0aWNlbGVhZ3VlLmNvbS8ifQ.bUpAhMK68EysS6kah0muyI7awlnqIedLEK1vHIeP8BFRGXPgDOGv4gDib498xJpKlkab0EGxpGCiWBNOks49jQ give me json responce';
test.describe('CLD City API Chaining @smokeapi', () => {

  test('Get Token → Encrypt → Get City', async ({ request }) => {

    // 1. Get Token
    const token = await getToken(request);

    expect(token).toBeTruthy();

    // 2. Encrypt
    const encryption = await encrypt(request);

    expect(encryption).toBeTruthy();

    // 3. Get City using token + encryption
    const response = await getCity(
      request,
      token,
      encryption
    );

    const responacebody = await response.json();
    console.log(responacebody);
    expect(response.status()).toBe(200);
  });

  test('Insert City API Chain', async ({ request }) => {

  // 1. Get Token
  const token = await getToken(request);

  // 2. Encrypt Insert City data
  const encryption = await insertEncryption(request);

  // 3. Insert City using token + encryption
  const response = await insertCity(
    request,
    token,
    encryption
  );
  console.log('Final Status:', response.status());

  expect(response.status()).toBe(200);
});

 test('Update City API Chain', async ({ request }) => {

  // 1. Get Token
  const token = await getToken(request);

  // 2. Encrypt Insert City data
  const encryption = await updateEncryption(request);

  // 3. Insert City using token + encryption
  const response = await updateCity(
    request,
    token,
    encryption
  );



  console.log('Final Status:', response.status());

  expect(response.status()).toBe(200);
});

 test('delete City API Chain', async ({ request }) => {

  // 1. Get Token
  const token = await getToken(request);

  // 2. Encrypt Insert City data
  const encryption = await insertEncryption(request);

  // 3. Insert City using token + encryption
  const response = await deleteCity(
    request,
    token,
    encryption
  );

  console.log('Final Status:', response.status());

  expect(response.status()).toBe(200);
});

});