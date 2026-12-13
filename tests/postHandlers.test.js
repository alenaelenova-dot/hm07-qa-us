// eslint-disable-next-line no-undef
const config = require('../config');

const requestBody = {
    "firstName": "Leo",
    "phone": "+10001234567",
    "address": "90012 200 N. Spring Street, LA"
}

test('Returns status 201 for creating a user account', async () => {
    let actualStatus;
	try {
		const response = await fetch(`${config.API_URL}/api/v1/users`, {
			method: 'POST',
			headers: {
			'Content-Type': 'application/json'
			},
			body: JSON.stringify(requestBody)
		});
		actualStatus = response.status;		
	} catch (error) {
		console.error(error);
	}
	expect(actualStatus).toBe(201);
});

test('Check the length of authtoken to be 36 characters', async () => {
	let response;
	try {
		response = await fetch(`${config.API_URL}/api/v1/users`, {
			method: 'POST',
			headers: {
			'Content-Type': 'application/json'
			},
			body: JSON.stringify(requestBody)
		});
	} catch (error) {
		console.error(error);
	}
	let data = await response.json();
	expect(data).toHaveProperty('authToken');
	let authTokenLength = data.authToken.length;
	expect(authTokenLength).toBe(36);
});