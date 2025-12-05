import DataDetails from '../models/dataDetails.js';


const postDeails = async (req, res) => {
    try {
        const { name, phone, userId } = req.body;
        const newDetails = new DataDetails({ name, phone, userId });
        await newDetails.save();
        res.status(201).json({ success: true, data: newDetails });
    } catch (error) {
        console.error(`Error in postDeails function: ${error.message}`);
        res.status(500).json({ success: false, error: "Internal server error" });
    }
}

export { postDeails };