const {test, expect} = require('@playwright/test');
const { faker } = require('@faker-js/faker');    
const {DateTime} = require('luxon');

const BaseUrl = 'https://restful-booker.herokuapp.com'
let token;
let bookingID;
let randomFirstName;
let randomLastName;
let randomPrice;
let checkinDate;
let checkoutDate;
let additionalneeds;

test.beforeAll('Create Authentication Token', async ({ request }) => {

    const response= await request.post(`${BaseUrl}/auth`, {
        data: {
            username: 'admin',  
            password: 'password123'
        }
    }); 
    expect(response.status()).toBe(200);
    const responseBody = await response.json();
    expect(responseBody).toHaveProperty('token');
    token = responseBody.token;
    console.log(responseBody)
});

// to create booking: static Data
test.skip('Create Booking', async ({ request }) => { 
    const response = await request.post(`${BaseUrl}/booking`, {
        data: {
        firstname : "Shubham",
        lastname : "Sonawane",
        totalprice : 111,
        depositpaid : true,
        bookingdates : {
        checkin: "2018-01-01",
        checkout : "2019-01-01"
        },
        additionalneeds : "Breakfast"
        }
    });
    expect(response.status()).toBe(200);
    const responseBody = await response.json(); 
    expect(responseBody).toHaveProperty('booking.firstname', 'Shubham');
    expect(responseBody).toHaveProperty('booking.lastname', 'Sonawane');
    expect(responseBody).toHaveProperty('booking.totalprice', 111);
    expect(responseBody).toHaveProperty('booking.depositpaid', true);
    console.log(responseBody);
});

//Test to create booking with dynamic data from jason file
const bookingDetails = require('../../test data/booking_details.json');
test.skip('Create Booking with dynamic data', async ({ request }) => {
    const response = await request.post(`${BaseUrl}/booking`, {
        data: bookingDetails    
    });
    expect(response.status()).toBe(200);
    const responseBody = await response.json();
    expect(responseBody).toHaveProperty('booking.firstname', bookingDetails.firstname);
    expect(responseBody).toHaveProperty('booking.lastname', bookingDetails.lastname);
    expect(responseBody).toHaveProperty('booking.totalprice', bookingDetails.totalprice);
    expect(responseBody).toHaveProperty('booking.depositpaid', bookingDetails.depositpaid);
    console.log(responseBody);
});


//Test to create booking with dynamic data from faker library

//Running CRUD operations together: Create, Read, Update, Delete

//Create

test('Create Booking with dynamic data from faker', async ({ request }) => {
    console.log('Creating booking');
    randomFirstName = faker.person.firstName();
    randomLastName = faker.person.lastName();
    randomPrice= faker.number.int({ min: 50, max: 500 });
    checkinDate = DateTime.now().toFormat('yyyy-MM-dd');
    checkoutDate = DateTime.now().plus({ days: 7 }).toFormat('yyyy-MM-dd');
    additionalneeds = faker.helpers.arrayElement(['Breakfast', 'Lunch', 'Dinner', 'None']);
    const response = await request.post(`${BaseUrl}/booking`, {
        data: {
            firstname : randomFirstName,
            lastname : randomLastName,
            totalprice : randomPrice,
            depositpaid : true,
            bookingdates : {
                checkin: checkinDate,
                checkout : checkoutDate
            },
            additionalneeds : additionalneeds
        }
    });
    expect(response.status()).toBe(200);
    const createresponseBody = await response.json();
    console.log(createresponseBody);
    bookingID = createresponseBody.bookingid;
});

//Read

test('Get Booking details by ID', async ({ request }) => {
    console.log('Getting booking details by ID');
    const response = await request.get(`${BaseUrl}/booking/${bookingID}`);
    expect(response.status()).toBe(200);
    const getresponseBody = await response.json();
    expect(getresponseBody).toHaveProperty('firstname', randomFirstName);
    expect(getresponseBody).toHaveProperty('lastname', randomLastName);
    console.log(getresponseBody);
});

//Update

test('Update Booking', async ({ request }) => {
    console.log('Updating booking');
    const response = await request.put(`${BaseUrl}/booking/${bookingID}`, {
        headers: {
            //'Content-Type': 'application/json',
           // 'Accept': 'application/json',
            'Cookie': `token=${token}`
        },
        data: {
            firstname : randomFirstName+'s',
            lastname : randomLastName,
            totalprice : randomPrice,
            depositpaid : true,
            bookingdates : {
                checkin: checkinDate,
                checkout : checkoutDate
            },
            additionalneeds : additionalneeds       
        }
    });
    expect(response.status()).toBe(200);
    const updateresponseBody = await response.json();
    expect(updateresponseBody).toHaveProperty('firstname', randomFirstName+'s');
    console.log(updateresponseBody);
});

//Delete
test('Delete Booking', async ({ request }) => {
    console.log('Deleting booking');
    const response = await request.delete(`${BaseUrl}/booking/${bookingID}`, {  
        headers: {
            'Cookie': `token=${token}`
        }
    });
    expect(response.status()).toBe(201);
    expect(response.statusText()).toBe('Created');
    console.log(`Booking with ID ${bookingID} deleted successfully.`);
});


//Verify Deletion
test('Verify Deletion of Booking', async ({ request }) => {
    console.log('Verifying deletion of booking');
    const response = await request.get(`${BaseUrl}/booking/${bookingID}`);
    expect(response.status()).toBe(404);
    expect(response.statusText()).toBe('Not Found');
    console.log(`Booking with ID ${bookingID} not found, deletion verified.`);
});