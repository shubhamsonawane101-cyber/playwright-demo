import {test,expect} from "@playwright/test"
import {BookingDataGenerator} from "../../test data/BookingDataGenerator.js"
let baseURL= "https://restful-booker.herokuapp.com"
let token;

test("Create Booking", async({request})=>{
    const requestBody= BookingDataGenerator.getRequestBody({totalprice: 111})
    console.log('RequestBody is', requestBody)
    const response= await request.post(`${baseURL}/booking`,{
        data: requestBody
    })
    const responseBody= await response.json()
    console.log('ResponseBody is', responseBody)
    await expect(response.status()).toBe(200)
    await expect(responseBody).toHaveProperty('booking.firstname',requestBody.firstname)
})
