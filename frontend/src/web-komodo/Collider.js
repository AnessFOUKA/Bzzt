export function detectInbound(x1, y1, width1, heigth1, x2, y2, width2, heigth2){
    return !(
        x1+width1<x2 ||
        x1>x2+width2 ||
        y1+heigth1<y2 ||
        y1>y2+heigth2 
    );
}

export class Collider{
    constructor(x,y,width,height){
        this.x=x;
        this.y=y;
        this.width=width;
        this.height=height;
    }

    checkCollision(collider){
        const sides={};
        for(let side of ["up","down","left","right","collideTrue"]){
            sides[side]=false;
        }
        if(detectInbound(this.x,this.y,this.width,this.height,
                        collider.x,collider.y,collider.width,collider.height)){

            let dx = (this.x + this.width/2) - (collider.x + collider.width/2);
            let dy = (this.y + this.height/2) - (collider.y + collider.height/2);

            let combinedHalfWidths = (this.width + collider.width)/2;
            let combinedHalfHeights = (this.height + collider.height)/2;

            let overlapX = combinedHalfWidths - Math.abs(dx);
            let overlapY = combinedHalfHeights - Math.abs(dy);

            if(overlapX < overlapY){
                if(dx > 0){
                    sides.left = true;
                } else {
                    sides.right = true;
                }
            } else {
                if(dy > 0){
                    sides.up = true;
                } else {
                    sides.down = true;
                }
            }

            sides.collideTrue = true;
        }
        return sides;
    }
}