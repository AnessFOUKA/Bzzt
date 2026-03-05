import AnimatedImage from "../web-komodo/AnimatedImage";
import ItemHandler from "../web-komodo/ItemHandler";

class GameOverScreen extends ItemHandler{
    constructor(){
        super(0,0,[],[]);
    }
    create(){
        //112 56 21 2
        super.create();
        for(let i of this.mother.elements){
            if(i.idsList.includes("GameMap"))this.gameInstance.removeItem(i.arrayId,this.mother);
        }
        for(let i=0;i<=1000;i+=20){
            this.gameInstance.addItem(new AnimatedImage("../assets.png",i,0,[{x:113,y:56,width:20,height:2,frameTimeIndex:0,frameTimeMax:1}],0,0,2,2,1,[],[]),this);
        }
        this.gameInstance.addItem(new AnimatedImage("../assets.png",420,-300,[{x:97,y:68,width:98,height:58,frameTimeIndex:0,frameTimeMax:1},{x:0,y:0,width:0,height:0,frameTimeIndex:0,frameTimeMax:1}],0,3,1,1,1,[],[]),this);
    }
    step(){
        super.step();
        if(this.y<(this.cameras[0].cameraY+this.cameras[0].renderers[0][3])-20){
            this.y+=this.gameInstance.dt*1400;
            console.log(this.y)
        }
    }
}

export default GameOverScreen;