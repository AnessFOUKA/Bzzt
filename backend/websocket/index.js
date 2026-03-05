class KomodoWsServer{
    http=require("http");
    webSocketServer=require("websocket").server;
    constructor(authorizedOrigins,methodsTable,port,rooms,nonWsClientMessage){
        this.server=this.http.createServer((request,response)=>{
            console.log(nonWsClientMessage?nonWsClientMessage:"connection to websocket server must be from websocket client");
            response.writeHead(401);
            response.end();
        });
        this.server.listen(port, 'localhost', ()=>{
            console.log(`ws server is launched | http://localhost:${port}`);
        });
        this.ws=new this.webSocketServer({
            httpServer:this.server,
            autoAcceptConnections:false
        });
        this.authorizedOrigins=authorizedOrigins;
        this.methodsTable=methodsTable;
        this.rooms=rooms?rooms:{};
        this.checkOrigin=(origin)=>{
            return (this.authorizedOrigins.includes(origin));
        }

        this.startServer=()=>{
            this.ws.on("request",(request)=>{
                if(!this.checkOrigin(request.origin)){
                    request.reject();
                    return ;
                }
                const connection=request.accept("echo-protocol",request.origin);
                connection.on("message",(message)=>{
                    if(message.type==="utf8"){
                        const Information=JSON.parse(message.utf8Data);
                        if(Information.type==="createRoom"){
                            const RoomId=Date.now().toString();
                            connection.username=Information.data.username;
                            connection.room=RoomId;
                            this.rooms[RoomId]=[connection];
                            connection.on("close",()=>{
                                delete this.rooms[RoomId];
                            })
                            connection.sendUTF(JSON.stringify({
                                type:"createRoom",
                                data:{
                                    roomId:RoomId
                                }
                            }))
                        }
                        if(Information.type==="joinRoom"){
                            const RoomId=Information.data.roomId;
                            let error=false;
                            for(let user of this.rooms[RoomId]){
                                if(user.username===Information.data.username){
                                    error=true;
                                    connection.sendUTF(JSON.stringify({
                                        type:"joinRoom",
                                        data:{
                                            error:"a player using this username is already here in room"
                                        }
                                    }))
                                }
                            }
                            if(!error){
                                connection.username=Information.data.username;
                                connection.room=RoomId;
                                this.rooms[RoomId].push(connection);
                                connection.on("close",()=>{
                                    for(let i=0;i<this.rooms[RoomId].length;i++){
                                        if(connection.username===this.rooms[RoomId][i].username)this.rooms[RoomId].splice(i,1);
                                    }
                                })
                                connection.sendUTF(
                                    JSON.stringify({
                                        type:"joinRoom",
                                        data:{
                                            status:"success",
                                            roomId:RoomId
                                        }
                                    })
                                )
                            }
                        }
                        if(Information.type==="infoMessage"){
                            for(let methodIndex in methodsTable){
                                if(methodIndex===Information.data.subType){
                                    this.methodsTable[methodIndex](Information,connection);
                                }
                            }
                            for(let i of this.rooms[connection.room]){
                                if(i.username!=connection.username && Information.data.target==="noSelfRet"||Information.data.target==="everyone"){
                                    i.sendUTF(JSON.stringify(Information));
                                }
                            }
                            if(Information.data.target==="selfRet"){
                                connection.sendUTF(JSON.stringify(Information));
                            }
                        }
                    }
                });
            })
        }
    }
};

let wsServer=new KomodoWsServer(["http://localhost:5173","http://10.101.15.126:5173"],{
    "stdMessage":(message,connection)=>{
        if(!wsServer.messages[connection.room]){
            wsServer.messages[connection.room]=[];
        }
        wsServer.messages[connection.room].push(message);
    },
    "getPlayers":(message,connection)=>{
        message.players = wsServer.rooms[connection.room].map(c => ({
            username: c.username
        }));
        message.data.target="everyone"
    },
    "startGame":(message,connection)=>{
        if(!wsServer.score[connection.room]){
            message.data.target="everyone"
            wsServer.score[connection.room]={
                chrono:60,
                interval:null,
                timeout:null
            };
            for(let cn of wsServer.rooms[connection.room]){
                wsServer.score[cn.room][cn.username]=0;
            }
            message.data.value=0;
        }else{
            message.data={
                error:"game is alreay launched !",
                target:"selfRet"
            };
        }
        wsServer.score[connection.room].timeout=setTimeout(()=>{
            let max=null;
            for(let score in wsServer.score[connection.room]){
                if(max===null && score!="chrono" && score!="timeout" && score!="interval" || wsServer.score[connection.room][score]>=wsServer.score[connection.room][max] && score!="chrono"){
                    max=score;
                }
            }
            wsServer.rooms[connection.room].lastWinner=max;
            for(let cn of wsServer.rooms[connection.room]){
                cn.sendUTF(JSON.stringify({
                    type:"infoMessage",
                    data:{
                        subType:"won",
                        username:max
                    }
                }))                           
            }
            clearInterval(wsServer.score[connection.room].interval);
            clearTimeout(wsServer.score[connection.room].timeout);
            wsServer.score[connection.room]=null;
        },60000)

        wsServer.score[connection.room].interval=setInterval(()=>{
            wsServer.score[connection.room].chrono--;
            if(wsServer.rooms[connection.room]){
                for(let cn of wsServer.rooms[connection.room]){
                    cn.sendUTF(JSON.stringify({
                        type:"infoMessage",
                        data:{
                            subType:"chronoState",
                            chrono:wsServer.score[connection.room].chrono
                        }
                    }))
                }
            }else{
                clearInterval(wsServer.score[connection.room].interval);
                clearTimeout(wsServer.score[connection.room].timeout);
                delete wsServer.score[connection.room]
                delete wsServer.messages[connection.room]
            }
        },1000)
        
    },
    "previousMessages":(message,connection)=>{
        message.data.target="selfRet"
        if(wsServer.messages[connection.room]){
            message.previousMessages=wsServer.messages[connection.room];
        }
        message.lastWinner=wsServer.rooms[connection.room].lastWinner
    },
    "increaseScore":(message,connection)=>{
        if(wsServer.score[connection.room][connection.username]!=undefined){
            message.data.target="everyone";
            message.data.username=connection.username;
            wsServer.score[connection.room][connection.username]+=message.data.valueToAdd;
            message.data.value=wsServer.score[connection.room][connection.username];
        }else{
            message.data.target="selfRet";
            message.data.error="you are not in game";
        }
    },
    "decreaseScore":(message,connection)=>{
        if(wsServer.score[connection.room][connection.username]!=undefined){
            message.data.target="everyone";
            message.data.username=connection.username;
            wsServer.score[connection.room][connection.username]-=message.data.valueToSubstract;
            message.data.value=wsServer.score[connection.room][connection.username];
        }else{
            message.data.target="selfRet";
            message.data.error="you are not in game";
        }
    }
},5000);
wsServer.messages={};
wsServer.score={};
wsServer.startServer();