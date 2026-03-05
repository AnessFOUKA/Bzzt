import ItemHandler from "../web-komodo/ItemHandler";
import AnimatedImage from "../web-komodo/AnimatedImage";
import { Collider } from "../web-komodo/Collider";
import GameOverScreen from "./GameOverScreen";

class Enemy extends ItemHandler{
    constructor(x, y){
        super(x, y, ["enemy"], []);
        this.lost=false
        this.collider=new Collider(this.x,this.y,19,19);
    }
    create(){
        this.gameInstance.addItem(new AnimatedImage("../assets.png",0,0,[{x:69,y:5,width:19,height:19,frameTimeIndex:0,frameTimeMax:1}],0,0,1,1,1,[],[]),this);
        this.gameInstance.addItem(new AnimatedImage("../assets.png",18,-2,[{x:28,y:3,width:19,height:23,frameTimeIndex:0,frameTimeMax:1},{x:28,y:27,width:19,height:23,frameTimeIndex:0,frameTimeMax:1}],0,18,1,1,1,[],[]),this);
        this.gameInstance.addItem(new AnimatedImage("../assets.png",-18,-2,[{x:48,y:3,width:19,height:23,frameTimeIndex:0,frameTimeMax:1},{x:48,y:27,width:19,height:23,frameTimeIndex:0,frameTimeMax:1}],0,18,1,1,1,[],[]),this);
        this.gameInstance.addItem(new AnimatedImage("../assets.png",0,2,[
            {x:3,y:5,width:19,height:15,frameTimeIndex:0,frameTimeMax:30},
            {x:3,y:21,width:19,height:15,frameTimeIndex:0,frameTimeMax:1},
            {x:3,y:37,width:19,height:15,frameTimeIndex:0,frameTimeMax:1},
            {x:3,y:53,width:19,height:15,frameTimeIndex:0,frameTimeMax:1},
            {x:3,y:37,width:19,height:15,frameTimeIndex:0,frameTimeMax:1},
            {x:3,y:21,width:19,height:15,frameTimeIndex:0,frameTimeMax:1},
        ],0,18,1,1,1,[],[]),this);
    }
    step(){
        super.step();
        this.collider.x=this.x;
        this.collider.y=this.y;
        const target=this.mother.getElementById("target");
        if(target[0]){
            const playerDistance=Math.sqrt(Math.pow(target[0].x-this.x,2)+Math.pow(target[0].y-this.y,2))
            if(playerDistance>0){
                this.x+=(target[0].x-this.x)/playerDistance;
                this.y+=(target[0].y-this.y)/playerDistance;
            }
            const bullets=this.mother.getElementById("projectile");
            for(let i of bullets){
                if(this.collider.checkCollision(i.collider).collideTrue){
                    this.gameInstance.removeItem(this.arrayId,this.mother);
                    this.gameInstance.ws.infoMessage({
                        subType:"increaseScore",
                        valueToAdd:5
                    })
                }
            }
            if(this.collider.checkCollision(target[0].collider).collideTrue && !this.lost){
                console.log("lost");
                this.lost=true;
                this.gameInstance.addItem(new GameOverScreen(),this.gameInstance);
                console.log(this.gameInstance)
                this.gameInstance.ws.infoMessage({
                    subType:"decreaseScore",
                    valueToSubstract:10
                })
            }
        }
    }
}

export default Enemy;