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
