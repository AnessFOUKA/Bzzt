import AnimatedImage from "../web-komodo/AnimatedImage";
import { detectInbound, Collider } from "../web-komodo/Collider";

class Projectile extends AnimatedImage{
    constructor(x,y,speedVector){
        super("../assets.png", x, y, [{x:35,y:57,width:3,height:3,frameTimeIndex:0,frameTimeMax:1}], 0, 1, 2, 2, 1, ["projectile"], [])
        this.speedVector=speedVector;
        this.collider=new Collider(this.x,this.y,this.imageCoords[this.imageCoordsIndex].width,this.imageCoords[this.imageCoordsIndex].height)
    }
    
    create(){
        super.create();
    }

    step(){
        super.step();
        this.x+=this.speedVector[0]*this.gameInstance.dt;
        this.y+=this.speedVector[1]*this.gameInstance.dt;
        if(!detectInbound(this.x,this.y,this.imageCoords[this.imageCoordsIndex].width,this.imageCoords[this.imageCoordsIndex].height,this.cameras[0].cameraX,this.cameras[0].cameraY,this.cameras[0].renderers[0][2],this.cameras[0].renderers[0][3])){
            this.gameInstance.removeItem(this.arrayId,this.mother);
        }
        this.collider.x=this.x;
        this.collider.y=this.y;
    }
}

export default Projectile;