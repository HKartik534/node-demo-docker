import axios from "axios";

class Apiservice {
    demo(){
        return axios.get("/api")

    }
    
}

export default new Apiservice