import AnimatedImage from "../web-komodo/AnimatedImage";
import ItemHandler from "../web-komodo/ItemHandler";
import LobbyMenu from "./LobbyMenu";

class MainMenu extends ItemHandler{
    constructor(){
        super(0,0,[],[])
        this.index=0;
    }
    
    create(){
        this.gameInstance.addItem(new AnimatedImage("../assets.png", 450,250, [{x:102,y:148,width:83,height:28,frameTimeIndex:0,frameTimeMax:1}], 0, 1, 1, 1, 1, ["projectile"], []),this);
    }

    step(){
        super.step();
        if(this.index>=0 && this.index<=0.5){
            this.gameInstance.ctx.fillStyle = "black";
            this.gameInstance.ctx.font = "10px Arial";
            this.gameInstance.ctx.fillText("press 'a' key", 462, 300);
        }
        if(this.index<=1){
            this.index+=this.gameInstance.dt;
        }else{
            this.index=0;
        }

        if(this.gameInstance.mainInputManager.checkClicked("a")){
            this.gameInstance.setShowRoomForm(true);
        }

        if(this.gameInstance.roomId!="no roomId"){
            this.gameInstance.removeItem(this.arrayId,this.mother);
            this.gameInstance.addItem(new LobbyMenu(),this.mother);
        }
    }
};

export default MainMenu;