const mongoose = require("mongoose")
const Restaurant = require("./models/restaurant.model")

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/restaurantDB"

// 1. Delete a restaurant by ID
async function deleteRestaurantById(restaurantId) {
    const restaurant = await Restaurant.findByIdAndDelete(restaurantId)
    console.log("Deleted by ID:", restaurant)
}

// 2. Delete a restaurant by name
async function deleteRestaurantByName(name) {
    const restaurant = await Restaurant.findOneAndDelete({ name })
    console.log("Deleted by name:", restaurant)
}

async function runRestaurantDeletes() {
    await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 5000 })

    const yoChina = await Restaurant.findOne({ name: "Yo China" })
    if (yoChina) {
        await deleteRestaurantById(yoChina._id)
    } else {
        console.log("Yo China not found")
    }

    await deleteRestaurantByName("Som Sarovar")
}

runRestaurantDeletes()
    .catch((error) => {
        console.error("Error deleting restaurants:", error)
    })
    .finally(async () => {
        await mongoose.connection.close()
    })
