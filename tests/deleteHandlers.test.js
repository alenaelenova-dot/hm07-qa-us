// eslint-disable-next-line no-undef
const config = require('../config');

test('Returns status 200 for deleting the kit', async () => {
    let actualStatus;
	try {
		let response = await fetch(`${config.API_URL}/api/v1/kits/5`, {
			method: 'DELETE',
		});
		actualStatus = response.status;
	} catch (error) {
		console.error(error);
	}
	expect(actualStatus).toBe(200);
});

test('Check the property ok true for deleting the kit', async () => {
	let data;
	try {
		let response = await fetch(`${config.API_URL}/api/v1/kits/5`, {
		method: 'DELETE',
		});
		data = await response.json();
	} catch (error) {
		console.error(error);
	}
	expect(data).toHaveProperty('ok');
	expect(data.ok).toBe(true);
});