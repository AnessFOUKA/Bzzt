import AnimatedImage from "../web-komodo/AnimatedImage";
import Projectile from "./Projectile";
import { Collider } from "../web-komodo/Collider";

class Player extends AnimatedImage{
    constructor(x, y) {
        const currentMovement = "down";
        const positions = {
            "down": [
                {x:35,y:61,width:19,height:52,frameTimeIndex:0,frameTimeMax:1},
                {x:55,y:61,width:19,height:52,frameTimeIndex:0,frameTimeMax:1},
                {x:75,y:61,width:19,height:52,frameTimeIndex:0,frameTimeMax:1},
                {x:55,y:61,width:19,height:52,frameTimeIndex:0,frameTimeMax:1}
            ],
            "up": [
                {x:35,y:114,width:19,height:52,frameTimeIndex:0,frameTimeMax:1},
                {x:55,y:114,width:19,height:52,frameTimeIndex:0,frameTimeMax:1},
                {x:75,y:114,width:19,height:52,frameTimeIndex:0,frameTimeMax:1},
                {x:55,y:114,width:19,height:52,frameTimeIndex:0,frameTimeMax:1}
            ]
        };
        super("../assets.png", x, y, positions[currentMovement], 0, 1, 1, 1, 1, ["target"], []);
        this.currentMovement = currentMovement;
        this.positions = positions;
        this.count=0;
        this.maxCount=0.1;
        this.collider=new Collider(this.x,this.y,19,52);
    }
    step(){
        super.step();
        this.collider.x=this.x;
        this.collider.y=this.y;
        const up=this.gameInstance.mainInputManager.checkPressed("ArrowUp");
        const down=this.gameInstance.mainInputManager.checkPressed("ArrowDown");
        const left=this.gameInstance.mainInputManager.checkPressed("ArrowLeft");
        const right=this.gameInstance.mainInputManager.checkPressed("ArrowRight");
        const vector={x:0,y:0};
        if(up+down+left+right==0){
            this.animationSpeed=0;
            this.imageCoordsIndex=1;
        }else{
            this.animationSpeed=6;
        }
        if(up){
            vector.y=-1;
            //this.x+=this.gameInstance.dt*200;
            this.currentMovement="up"
        }
        if(down){
            vector.y=1;
            //this.x+=this.gameInstance.dt*200;
            this.currentMovement="down"
        }
        if(left){
            vector.x=-1;
            //this.y-=this.gameInstance.dt*200;
        }
        if(right){
            vector.x=1;
            //this.y+=this.gameInstance.dt*200;
        }
        const vectorLength=Math.sqrt(Math.pow(vector.x,2)+Math.pow(vector.y,2));
        if(vectorLength>0){
            this.x+=(vector.x/vectorLength)*200*this.gameInstance.dt;
            this.y+=(vector.y/vectorLength)*200*this.gameInstance.dt;
        }
        if(this.gameInstance.mainInputManager.checkPressed("a")&&this.count<=0){
            const missile=this.currentMovement==="up"?new Projectile(this.x+14,this.y-3,[0,-200]):new Projectile(this.x+14,this.y+this.imageCoords[this.imageCoordsIndex].height,[0,200])
            this.gameInstance.addItem(missile,this.mother);
            this.count=this.maxCount
        }else if(this.gameInstance.mainInputManager.checkPressed("a")){
            this.count-=this.gameInstance.dt;
        }
        this.imageCoords=this.positions[this.currentMovement];
    }
}

export default Player;