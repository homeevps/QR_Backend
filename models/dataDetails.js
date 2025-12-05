import mongoose from "mongoose";

const dataDetailsSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    phone: {
        type: String,
        required: true, 
    },
    userId: {
        type: String,
        required: true,
    },
}, {
    timestamps: true, 
});
const DataDetails = mongoose.model("DataDetails", dataDetailsSchema);
export default DataDetails;