import { useEffect } from "react"
import Apiservice from "../utils/Apiservice"

export default function Home(){
    const callApi=()=>{
        Apiservice.demo()
        .then((res)=>{
            console.log(res);
        })
        .catch((err)=>{
            console.log(err);
            
        })
    }
    useEffect(()=>{
        callApi()
    },[])
    return(
        <>
        <h1>Hello world</h1>
        </>
    )
}