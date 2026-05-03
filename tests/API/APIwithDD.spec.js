import {test,expect} from "@playwright/test"

let baseURL= "https://restful-booker.herokuapp.com"
let token;
let testdata= require('../../test data/booking_details.json') //C:\Users\SHREE\OneDrive\Desktop\PlaywrightDemo\test data\booking_details.json

test('create booking',async({request})=>{
    const response= await request.post(`${baseURL}/booking`,{
        data: testdata[1]
    })
    const responsebody= await response.json()
    console.log(responsebody)
    expect(responsebody).toHaveProperty('booking.firstname', testdata[1].firstname)
})
