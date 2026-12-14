import ImageKit from '@imagekit/nodejs';


const imagekit = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
})

export async function uploadImage(buffer: any, name:string){
   try{
     const result = await imagekit.files.upload({
      file: buffer.toString("base64"),
      fileName: name + new Date().toDateString(),
      folder: "/instamart/products"
    })

    return result;
   }
   catch(error){
     throw error;
   }
}