// eslint-disable-next-line no-undef
const config = require('../config');

test('Check the property of deleting the kit', async () => {
	let response;
    try {
        response = await fetch(`${config.API_URL}/api/v1/kits/5`, {
        method: 'DELETE',
        });
	} catch (error) {
		console.error(error);
	}
    let data = await response.json();
    console.log(data);
    expect(data).toHaveProperty('ok');
    expect(data.ok).toBe(true);
});