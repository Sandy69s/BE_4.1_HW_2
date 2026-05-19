const express = require("express");
const cors = require("cors");
const app = express();

const { initializeDatabase } = require("./db/db.connect");
const Hotel = require("./modules/hotel.modules");

app.use(express.json());
app.use(cors());

initializeDatabase();

//Add a Hotel to database

async function createHotel( hotelData ){
  try{
    const hotel = new Hotel( hotelData );
    const savedHotel = await hotel.save();
    return savedHotel;
  }
  catch(error){
    throw error
  }
}

app.post("/hotels", async(req, res) => {
  try{
    const hotel = await createHotel( req.body );

    if(hotel){
      res.status(200).json({message:"Hotel added successfully", hotel:hotel});
    }else{
      res.status(404).json({error: "Hotel not found"});
    }
  }
  catch(error){
    res.status(500).json({error: "Error adding data to database"});
  }
})

//API to delete a hotel

async function DeleteHotelById( hotelId ){
    try{
        const deletedHotel = await Hotel.findByIdAndDelete( hotelId );
        return deletedHotel;
    }
    catch(error){
        throw error
    }
}

app.delete("/hotels/:hotelId", async(req, res) => {
    try{
        const deletedHotel = await DeleteHotelById( req.params.hotelId );

        if(deletedHotel){
            res.status(202).json({message: "Hotel deleted successfully", hotel: deletedHotel});
        }else{
            res.status(404).json({error: "Hotel not found"});
        }
    }
    catch(error){
        res.status(500).json({error: "Error deleting hotel"});
    }
})

//API - read all hotels

async function readAllHotels(){
    try{
        const hotels = Hotel.find();
        return hotels;
    }
    catch(error){
        console.log("Error reading hotels");
    }
}

app.get("/hotels", async(req, res) => {
    try{
        const hotels = await readAllHotels();

        if(hotels.length != 0){
            res.json(hotels);
        }else{
            res.status(404).json({error: "hotel not found"});
        }
    }
    catch(error){
        res.status(500).json({error: "Error fetching data"});
    }
});

//API - Read a hotel by name

async function readHotelByName(hotelName){
    try{
        const hotel = Hotel.findOne({name:hotelName});
        return hotel;
    }
    catch(error){
        console.log("Error reading hotel data", error);
    }
}

app.get("/hotels/:hotelName", async(req, res) => {
    try{
        const hotel = await readHotelByName( req.params.hotelName );

        if(hotel){
            res.json(hotel);
        }else{
            res.status(404).json({error: "hotel not found"});
        }
    }
    catch(error){
        res.status(500).json({error: "Error Fetching data"});
    }
});

//API - Read a hotel by phone number

async function readHotelByPhoneNumber( phoneNumber ){
    try{
        const hotel = await Hotel.findOne({phoneNumber: phoneNumber});
        return hotel;
    }
    catch(error){
        console.log("Error reading hotel", error);
    }
}

app.get("/hotels/directory/:phoneNumber", async(req, res) => {
    try{
        const hotel = await readHotelByPhoneNumber(req.params.phoneNumber);

        if(hotel){
            res.json(hotel);
        }else{
            res.status(404).json({error: "hotel not found"});
        }
    }
    catch(error){
        res.status(500).json({error: "Error fetching data"});
    }
});

//API - Read all hotels by rating

async function readHotelsByRating( hotelRating ){
    try{
        const hotels = await Hotel.find({rating:hotelRating });
        return hotels;
    }
    catch(error){
        console.log("Error Reading hotels");
    }
}

app.get("/hotels/rating/:hotelRating", async(req, res) => {
    try{
        const hotels = await readHotelsByRating( req.params.hotelRating );

        if(hotels.length != 0){
            res.json(hotels);
        }else{
            res.status(404).json({error: "hotel not found"});
        }
    }
    catch(error){
        res.status(500).json({error: "Error fetching data"});
    }
});

//API - Read hotels by category

async function readHotelsByCategory(hotelCategory){
    try{
        const hotels = await Hotel.find({category:hotelCategory });
        return hotels;
    }
    catch(error){
        console.log("Error reading hotel");
    }
}

app.get("/hotels/category/:hotelCategory", async(req, res) => {
    try{
        const hotels = await readHotelsByCategory( req.params.hotelCategory );

        if(hotels.length != 0){
            res.json(hotels);
        }else{
            res.status(404).json({error: "hotel not fond"});
        }
    }
    catch(error){
        res.status(500).json({error: "Error feching data"});
    }
})

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});