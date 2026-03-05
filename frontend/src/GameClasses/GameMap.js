import ItemHandler from "../web-komodo/ItemHandler";
import EnemyGenerator from "./EnemyGenerator";
import Player from "./Player";

class GameMap extends ItemHandler{
    constructor(){
        super(0,0,["GameMap"],[])
    }
    create(){
        this.gameInstance.addItem(new Player(200,200),this);
        this.gameInstance.addItem(new EnemyGenerator(30),this);
    }
    step(){
        super.step();
        this.gameInstance.ctx.fillStyle = "black";
        this.gameInstance.ctx.font = "15px Arial";
        this.gameInstance.ctx.fillText("Time: "+(this.gameInstance.chrono<10?"0":"")+this.gameInstance.chrono, 410, 48);
    }
}

export default GameMap;