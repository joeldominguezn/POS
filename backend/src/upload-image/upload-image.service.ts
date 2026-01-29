import { Injectable } from '@nestjs/common';
import {v2 as cloudinary } from "cloudinary";
import type { CloudinaryResponse } from './upload-image.response';
const streamifier = require("streamifier")

@Injectable()
export class UploadImageService {
    uploadFile(file: Express.Multer.File): Promise<CloudinaryResponse>{
        return new Promise<CloudinaryResponse>((resolve,reject)=>{
            const stream = cloudinary.uploader.upload_stream((error, result) => {
                if(error) return reject(error)
                resolve(result!)
            })
            streamifier.createReadStream(file.buffer).pipe(stream)
        })
    }
}
