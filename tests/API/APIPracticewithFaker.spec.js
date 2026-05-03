import {test,expect} from "@playwright/test"
import {faker} from "@faker-js/faker"
import {DateTime} from "luxon"

let baseURL= "https://restful-booker.herokuapp.com"
let token;
let bookingID;

test.beforeEach("Create Token", async({request})=>{
    const response= await request.post(`${baseURL}/auth`,{
        data:{
            'username': 'admin',
           'password':'password123'
        }
    })
    const responseBody= await response.json()
    console.log(responseBody)
    token= responseBody.token
})

test("Create Booking", async({request})=>{
    const response= await request.post(`${baseURL}/booking`,{
        data:{
        "firstname" : faker.person.firstName(),
        "lastname" : faker.person.lastName(),
        "totalprice" : faker.number.int({min:50,max:200}),
        "depositpaid" : true,
        "bookingdates" : {
            "checkin" : DateTime.now().toFormat('yyyy-MM-dd'),
            "checkout" : DateTime.now().plus({days:5}).toFormat('yyyy-MM-dd')
            },
        "additionalneeds" : faker.helpers.arrayElement(['Breakfast','Lunch','Dinner'])
        }
    })
    const responseBody= await response.json()
    console.log(responseBody)
    bookingID= await responseBody.bookingid
})

test("Get Bookings",async({request})=>{
    const response= await request.get(`${baseURL}/booking/${bookingID}`)
    const responseBody= await response.json()
    console.log(responseBody)
    await expect(response.status()).toBe(200)
})

test("Update Booking",async({request})=>{
    const response= await request.patch(`${baseURL}/booking/${bookingID}`,{
        headers:{
        'Cookie': `token=${token}`
        },
        data:{
            'firstname': 'Shubham',
            'lastname': faker.person.lastName()
        }
    })
    const responseBody= await response.json()
    console.log(responseBody)
    await expect(response.status()).toBe(200)
    await expect(responseBody).toHaveProperty('firstname','Shubham')
})

test("Delete booking", async({request})=>{
    const response= await request.delete(`${baseURL}/booking/${bookingID}`,{
        headers:{
            'Cookie': `token=${token}`
        }    
    })
    const responsebody = await response.text()
    console.log(responsebody)
    expect (response.status()).toBe(201)
})

