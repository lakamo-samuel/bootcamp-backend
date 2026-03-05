import { ApiError } from "../utils/api-errors.js";
import { ApiResponse } from "../utils/api-response.js";
import asyncHandler from "../utils/async-handler.js";

/*
const healthCheck = async(req,res,next) => {
    try {
        // const user = await getUserFromRequest(req);
        console.log("health check is reach")
        res.status(200).json(new ApiResponse(200, {Message: " Server is running"}))
    } catch (error) {
        console.log(error)
        res.status(500).json(new ApiError(500, {Message: "Internal Server Error"}))
    next(error);
    }
}
*/

const healthCheck = asyncHandler(async(req,res,next) => {
    res
    .status(200)
    .json(new ApiResponse(200, {Message: " Server is running"}))
})
export {healthCheck}