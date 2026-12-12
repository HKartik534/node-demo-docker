import axios from "axios";

class Apiservice {
    demo(){
        return axios.get("http://localhost:5000/")

    }
    
}

export default new Apiservice