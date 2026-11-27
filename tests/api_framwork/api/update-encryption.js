import { config } from '../config/config.js';

export async function updateEncryption(request) {

  const response = await request.post(
    `${config.baseURL}/api/Auth/Encrypt`,
    {
      headers: {
        'Content-Type': 'application/json'
      },

      data: {
        enc: "{'CityID':'105266','City':'nagpur22','CountryId':1596,'StateId':2804,'UserId':'33891','STDcode':'12345','IsDefault':'0','IPAddress':'192.168.168.4'}",
        encKey: 'string'
      }
    }
  );

  console.log('Insert Encryption Status:', response.status());

  const encryption = await response.text();

  console.log('Insert Encryption:', encryption);

  return encryption;
}
