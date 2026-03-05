import { useEffect, useState } from 'react'
import * as Engine from "./web-komodo/Engine";
import {RoomForm, getCookie} from './roomForm';
import LogoFader from './GameClasses/LogoFader';
import GameMap from './GameClasses/GameMap';
import LobbyMenu from './GameClasses/LobbyMenu';
import { useNavigate } from "react-router-dom";
export const ws=new Engine.KomodoWsClient("ws://localhost:5000",null,null,{
    "startGame":(message)=>{
      console.log(message);
      g1.removeItem(0,g1);
      g1.addItem(new GameMap(),g1);
    },
    "increaseScore":(message)=>{
      console.log(message);
    },
    "decreaseScore":(message)=>{
      console.log(message);
    },
    "chronoState":(message)=>{
      console.log(message);
      g1.chrono=message.data.chrono;
    },
    "won":(message)=>{
      console.log("list")
      console.log(message)
      g1.lastWinner=message.data.username;
      g1.removeItem(0,g1);
      g1.addItem(new LobbyMenu(),g1);
      console.log(g1);
    }
  },(message)=>{
  });

let g1=new Engine.Game(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","a"],960,544,"pixelated");
function App() {
  const [attr,setAttr]=useState(["","",""]);
  const [roomId,setRoomId]=useState("no roomId");
  const [showRoomForm,setShowRoomForm]=useState(false);
  const [players,setPlayers]=useState([]);
  const [messages,setMessages]=useState([]);
  const navigate=useNavigate();
  useEffect(()=>{
    if(!getCookie("username")){
      navigate("/signIn");
    }
    console.log(messages);
  },[messages])
  useEffect(()=>{
    g1=new Engine.Game(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","a"],960,544,"pixelated");
    g1.storeIn("#gameFrame");
    console.log("aaaa");
    g1.players=players;
    g1.setShowRoomForm=setShowRoomForm;
    g1.mainMemoryManager.addImg("../komodoBlack.png");
    g1.mainMemoryManager.addImg("../assets.png");
    g1.cameras=[new Engine.Camera([[0,0,960,544]],0,0)]
    g1.addItem(new LogoFader(400,250),g1);
    g1.gameLoop();
    g1.chrono=60;

    ws.roomJoinedCallback=(message)=>{
      setRoomId(message.data.roomId)
      g1.roomId=message.data.roomId;
      if(message.type==="createRoom"){
        g1.role="master";
      }else{
        g1.role="player";
      }
      ws.infoMessage({
        subType:"previousMessages"
      })
      ws.infoMessage({
        subType:"getPlayers"
      })
      console.log("test")
    }

    ws.methodsTable["getPlayers"]=(message)=>{
      setPlayers(message.players);
      console.log("players");
      console.log(message.players);
      console.log(players)
      g1.playersNumber=message.players.length;
    }

    ws.methodsTable["previousMessages"]=(message)=>{
      console.log(message);
      if(message.lastWinner){
        g1.lastWinner=message.lastWinner;
      }
      if(message.previousMessages){
        for(let i of message.previousMessages){
          console.log("aaaaeee")
          setMessages(prevMessages => [...prevMessages, i.data.text]);
        }
      }
    }

    ws.methodsTable["stdMessage"]=(message)=>{
      console.log(message);
      setMessages(prevMessages => [...prevMessages, message.data.text]);
      console.log(messages);
    }

    g1.roomId=roomId;
    g1.ws=ws;
    g1.lastWinner="nobody";
  },[])
  return (
    <>
      <section id="box">
          <section id="gameBox">
            <div id='gameFrame'></div>
            <section id="messagesBar">
              <label id="messagesBarTitle">Messages</label>
              <section id="messages">
                {messages.map((message,index)=>{
                  return <label key={index}>{message}</label>
                })}
              </section>
              <section id="sendBar">
                <div id="inputContainer"><input type="text" id="input" onChange={(e)=>{
                  const newAttr = [...attr];   
                  newAttr[2] = e.target.value; 
                  setAttr(newAttr);           
                }} value={attr[2]}/></div>
                <div><button id="buttonContainer" onClick={(e)=>{
                  ws.infoMessage({
                    subType:"stdMessage",
                    text:attr[2],
                    target:"everyone"  
                  })
                }}> {">"} </button></div>
              </section>
            </section>
          </section>
      </section>
      {showRoomForm?<RoomForm ws={ws} g1={g1} setShowRoomForm={setShowRoomForm}></RoomForm>:null}
    </>
  )
}/*
        ws.infoMessage({
          subType:"decreaseScore",
          valueToSubstract:5
        })

        ws.infoMessage({
          subType:"increaseScore",
          valueToAdd:5
        })

        ws.infoMessage({
          subType:"startGame",
          target:"noSelfRet"
        })

        ws.infoMessage({
          subType:"stdMessage",
          text:attr[2],
          target:"noSelfRet"  
        })

        ws.joinRoom(attr[0],attr[1]);

        ws.createRoom(attr[0]);

*/ 

export default App
