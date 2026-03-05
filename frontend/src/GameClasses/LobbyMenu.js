import ItemHandler from "../web-komodo/ItemHandler";
import EnemyGenerator from "./EnemyGenerator";
import GameMap from "./GameMap";
import Player from "./Player";

class LobbyMenu extends ItemHandler{
    constructor(){
        super(0,0,[],[]);
        this.index=0;
    }
    step(){
        super.step();
        this.gameInstance.ctx.fillStyle = "black";
        this.gameInstance.ctx.font = "30px Arial";
        this.gameInstance.ctx.fillText("LOBBY ROOM", 400, 100);
        
        this.gameInstance.ctx.fillStyle = "black";
        this.gameInstance.ctx.font = "15px Arial";
        this.gameInstance.ctx.fillText("roomId: "+this.gameInstance.roomId, 410, 200);
        this.gameInstance.ctx.fillStyle = "black";
        this.gameInstance.ctx.font = "15px Arial";
        this.gameInstance.ctx.fillText("role: "+this.gameInstance.role, 410, 216);
        this.gameInstance.ctx.fillStyle = "black";
        this.gameInstance.ctx.font = "15px Arial";
        this.gameInstance.ctx.fillText("players number: "+this.gameInstance.playersNumber, 410, 232);
        this.gameInstance.ctx.fillStyle = "black";
        this.gameInstance.ctx.font = "15px Arial";
        this.gameInstance.ctx.fillText("last winner: "+this.gameInstance.lastWinner, 410, 248);

        if(this.gameInstance.role==="master"){
            if(this.index>=0 && this.index<=0.5){
                this.gameInstance.ctx.fillStyle = "black";
                this.gameInstance.ctx.font = "10px Arial";
                this.gameInstance.ctx.fillText("press 'a' to start the game !", 410, 262);
            }
            if(this.index<=1){
                this.index+=this.gameInstance.dt;
            }else{
                this.index=0;
            }
            if(this.gameInstance.mainInputManager.checkClicked("a")){
                this.gameInstance.ws.infoMessage({
                    subType:"startGame",
                    target:"everyone"
                })
            }
        }

        console.log("test");
    }
}

export default LobbyMenu;