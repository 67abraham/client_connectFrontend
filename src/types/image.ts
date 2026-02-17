import axios from "axios"

export const Image = async()=>{
    const img = await axios.get("https://picsum.photos/40/40?random=1")
    if(img.data){
        sessionStorage.setItem("image", JSON.stringify(img.data))
        return img.data;
    }
}