import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
function GoogleCallback(){
    const navigate=useNavigate();
    useEffect(()=>{
        (async()=>{
            const url=new URLSearchParams(window.location.search);
            sessionStorage.setItem("token", url.get("token"));
            sessionStorage.setItem("username", url.get("username"));
            navigate("/");
        })();
    },[])

}

export default GoogleCallback;