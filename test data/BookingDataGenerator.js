import {faker} from "@faker-js/faker"
import {DateTime} from "luxon"

export class BookingDataGenerator{

    static getRequestBody(options={}){

        const firstname = options.firstname || faker.person.firstName()
        const lastname = options.lastname || faker.person.lastName()
        const totalprice = options.totalprice || faker.number.int({min:20,max:100})
        const depositpaid= true
        const checkin = options.checkin || DateTime.now().toFormat('yyyy-MM-dd')
        const checkout= options.checkout || DateTime.now().plus({days:5}).toFormat('yyyy-MM-dd')
        const additionalneeds = options.additionalneeds || faker.helpers.arrayElement(['Breakfast','Lunch','Dinner'])

        const requestBody = {
            firstname,
            lastname,
            totalprice,
            depositpaid,
            bookingdates:{
            checkin,
            checkout
            },
            additionalneeds
        }
    return requestBody
    }
}
 