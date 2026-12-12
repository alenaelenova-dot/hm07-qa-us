// eslint-disable-next-line no-undef
const config = require('../config');

const requestBody = {
	"name": "Refresh kit",
    "productsList": [
        {
            "id": 1,
            "quantity": 1
        },
        {
            "id": 2,
            "quantity": 3
        },
        {
            "id": 3,
            "quantity": 2
        },
        {
            "id": 4,
            "quantity": 4
        }
    ]
}

test('Returns status 200 for Changing the kit', async () => {
    let actualStatus;
	try {
		const response = await fetch(`${config.API_URL}/api/v1/kits/6`, {
			method: 'PUT',
			headers: {
			'Content-Type': 'application/json'
			},
			body: JSON.stringify(requestBody)
		});
		actualStatus = response.status;
	} catch (error) {
		console.error(error);
	}
	expect(actualStatus).toBe(200);
});
