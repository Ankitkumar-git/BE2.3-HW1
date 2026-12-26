const mongoose = require("mongoose")
const Restaurant = require("./models/restaurant.model")

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/restaurantDB"

// 1. Update a restaurant by ID
async function updateRestaurantById(restaurantId, updatedData) {
    const restaurant = await Restaurant.findByIdAndUpdate(restaurantId, updatedData, { new: true })
    console.log("Updated by ID:", restaurant)
}

// 2. Update a restaurant by name
async function updateRestaurantByName(name, updatedData) {
    const restaurant = await Restaurant.findOneAndUpdate({ name }, updatedData, { new: true })
    console.log("Updated by name:", restaurant)
}

// 3. Update a restaurant by phone number
async function updateRestaurantByPhoneNumber(phoneNumber, updatedData) {
    const restaurant = await Restaurant.findOneAndUpdate({ phoneNumber }, updatedData, { new: true })
    console.log("Updated by phone number:", restaurant)
}

async function runRestaurantUpdates() {
    await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 5000 })

    const yoChina = await Restaurant.findOne({ name: "Yo China" })
    if (yoChina) {
        await updateRestaurantById(yoChina._id, { rating: 4.1 })
    } else {
        console.log("Yo China not found")
    }

    await updateRestaurantByName("Somi", { name: "Som Sarovar" })
    await updateRestaurantByPhoneNumber("+1288997392", { isDeliveryAvailable: true })
}

runRestaurantUpdates()
    .catch((error) => {
        console.error("Error updating restaurants:", error)
    })
    .finally(async () => {
        await mongoose.connection.close()
    })
