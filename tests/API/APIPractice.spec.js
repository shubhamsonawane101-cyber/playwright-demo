import {test, expect} from "@playwright/test"

let BaseURL = "https://restful-booker.herokuapp.com"
let token;
let BookingID

test.beforeEach("Create Authentication token", async({request})=> {
    const response = await request.post(`${BaseURL}/auth`,{
        data:{
            username : 'admin',
            password : 'password123'
        }
    })
    expect (response.status()).toBe(200)
    const responseBody = await response.json();
    expect(responseBody).toHaveProperty('token');
    token = responseBody.token;
    console.log(responseBody)
})

test("Create Booking- POST request", async({request})=>{

    const response= await request.post(`${BaseURL}/booking`,{
        data:{
            
            "firstname" : "Jim",
            "lastname" : "Brown",
            "totalprice" : 111,
            "depositpaid" : true,
            "bookingdates" : {
             "checkin" : "2018-01-01",
             "checkout" : "2019-01-01"
                },
            "additionalneeds" : "Breakfast"
        }

    })
    await expect(response.status()).toBe(200)
    const responseBody = await response.json()
    console.log(responseBody)
    BookingID= responseBody.bookingid
    console.log(BookingID)
    expect(responseBody).toHaveProperty('booking.firstname','Jim')
    expect(responseBody).toHaveProperty('booking.lastname','Brown')
    expect(responseBody).toHaveProperty('booking.bookingdates.checkin','2018-01-01')
})

test("Get Booking", async({request})=>{
    const response= await request.get(`${BaseURL}/booking/${BookingID}`)
    const responseBody= await response.json()
    console.log(responseBody)
    await expect(response.status()).toBe(200)
})

test("Return all booking Ids- Get request", async({request})=>{
    const response = await request.get(`${BaseURL}/booking`)
    const responseBody= await response.json()
    console.log(responseBody)
    await expect(response.status()).toBe(200)
})

test('Update Booking- PUT request', async({request})=>{
    const response= await request.put(`${BaseURL}/booking/${BookingID}`,{
        headers:{
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Cookie': `token=${token}`
        },
        data:{
            "firstname" : "Shubham",
            "lastname" : "Brown",
            "totalprice" : 111,
            "depositpaid" : true,
            "bookingdates" : {
             "checkin" : "2018-01-01",
             "checkout" : "2019-01-01"
                },
            "additionalneeds" : "Breakfast"
        }
    })
        const responseBody= await response.json()
        console.log(responseBody)
        await expect(response.status()).toBe(200)
        await expect(responseBody).toHaveProperty('firstname','Shubham')
})

test("Delete Booking- DELETE request", async({request})=>{
    const response= await request.delete(`${BaseURL}/booking/${BookingID}`,{
        headers:{
            'Content-Type':'application/json',
            'Cookie':`token=${token}`
        }
    })
    //const responseBody= await response.json()
    //console.log(responseBody)
    await expect(response.status()).toBe(201)
})

test("Verify deletion", async({request})=>{
    const response= await request.get(`${BaseURL}/booking/${BookingID}`)
    expect (response.status()).toBe(404)
    expect (response.statusText()).toBe("Not Found")
})

