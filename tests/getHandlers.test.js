// eslint-disable-next-line no-undef
const config = require('../config');

test('Returns status 200 for list of deliveries', async () => {
	let actualStatus;
	try {
		const response = await fetch(`${config.API_URL}/api/v1/couriers`);
		actualStatus = response.status;	
	} catch (error) {
		console.error(error);
	}
	expect(actualStatus).toBe(200);
});

test('The whole shape of delivery object', async () => {
	let data = [];
	try {
		const response = await fetch(`${config.API_URL}/api/v1/couriers`);
		data = await response.json();
	} catch (error) {
		console.error(error);
	}
	const countDeliveries = data.length;
    expect(countDeliveries).toBeGreaterThan(0);
	data.forEach((delivery) => {
	expect(delivery).toHaveProperty('name');
	expect(delivery).toHaveProperty('workingHours');
	expect(delivery.workingHours).toHaveProperty('start');
	expect(delivery.workingHours).toHaveProperty('end')});	
});