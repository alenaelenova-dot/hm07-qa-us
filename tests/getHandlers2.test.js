// eslint-disable-next-line no-undef
const config = require('../config');

test('the whole shape of delivery object', async () => {
    let data = [];
    try {
        const response = await fetch(`${config.API_URL}/api/v1/couriers`);
        const data = await response.json();  
    } catch (error) {
        console.error(error);
    }
    data.forEach((delivery) => {
    expect(delivery).toHaveProperty('name');
    expect(delivery).toHaveProperty('workingHours');
    expect(delivery.workingHours).toHaveProperty('start');
    expect(delivery.workingHours).toHaveProperty('end')});
});
