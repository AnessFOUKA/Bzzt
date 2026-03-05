import { useState } from "react";
import { useNavigate } from "react-router-dom";

// Fonction pour lire un cookie
export function getCookie(name) {
    return sessionStorage.getItem(name);
}

export function RoomForm(data){
    const [message,setMessage]=useState("Room");
    const navigate=useNavigate();
    return (
        <>
            <section id="roomForm">
                <label id="title">{message}</label>
                {(()=>{
                    if(message==="Room"){
                        return (
                            <>
                                <label id="hint">join or create a room ?</label>
                                <div>
                                    <button onClick={async(e)=>{
                                        const accountData = getCookie("username");
                                        if(!accountData){
                                            navigate("/signIn");
                                        }else{
                                            data.ws.createRoom(accountData);
                                            data.setShowRoomForm(false);
                                        }
                                    }}>create</button>
                                    <button onClick={(e)=>{
                                        setMessage("Join room");
                                    }}>join</button>
                                </div>
                            </>
                        );
                    }
                    if(message==="Join room"){
                        return (
                            <>
                                <label className="hint">roomId</label>
                                <input type="text" id="roomId" className="field"/>
                                <div>
                                    <button onClick={async(e)=>{
                                        const accountData = getCookie("username");
                                        if(!accountData){
                                            navigate("/signIn");
                                        }else{
                                            data.ws.joinRoom(accountData, document.getElementById("roomId").value);
                                            data.setShowRoomForm(false);
                                        }
                                    }}>join</button> 
                                    <button onClick={(e)=>{
                                        setMessage("Room");
                                    }}>cancel</button>
                                </div>
                            </>
                        )
                    }
                })()}
            </section>
        </>
    )
}