import express from 'express';
import {postDeails}  from '../controllers/detailsController.js';

const routerDetails = express.Router();

routerDetails.post('/', postDeails);

export default routerDetails;