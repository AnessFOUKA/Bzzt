import GameObject from "../web-komodo/GameObject";
import Enemy from "./Enemy";
function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
class EnemyGenerator extends GameObject{
    constructor(maxEnemies){
        super(["gen"],[])
        this.count=0;
        this.maxCount=0.6
        this.maxEnemies=maxEnemies;
    }
    step(){
        this.apparitionZones=[[this.cameras[0].cameraX-200,this.cameras[0].cameraY,200,this.cameras[0].renderers[0][3]],[this.cameras[0].cameraX+this.cameras[0].renderers[0][2],this.cameras[0].cameraY,200,this.cameras[0].renderers[0][3]],[this.cameras[0].cameraX,this.cameras[0].cameraY-200,this.cameras[0].renderers[0][2],200],[this.cameras[0].cameraX,this.cameras[0].cameraY+this.cameras[0].renderers[0][3],this.cameras[0].renderers[0][3],200]]
        super.step();
        const enemies=this.mother.getElementById("enemy");
        const apparitionZone=this.apparitionZones[Math.floor(randomInt(0,this.apparitionZones.length-1))]
        if(enemies.length<this.maxEnemies && this.count<=0){
            //randomInt(this.cameras[0].cameraX,this.cameras[0].cameraX+this.cameras[0].renderers[0][2]),randomInt(this.cameras[0].cameraX,this.cameras[0].cameraY+this.cameras[0].renderers[0][3]))
            console.log(apparitionZone)
            console.log(this.apparitionZones)
            this.gameInstance.addItem(new Enemy(randomInt(apparitionZone[0],apparitionZone[0]+apparitionZone[2]),randomInt(apparitionZone[1],apparitionZone[1]+apparitionZone[3])),this.mother);
            this.count=this.maxCount;
        }else if(this.count>0){
            this.count-=this.gameInstance.dt;
        }
    }
}

export default EnemyGenerator;