import AnimatedImage from "../web-komodo/AnimatedImage";
import MainMenu from "./MainMenu";

class LogoFader extends AnimatedImage {
    constructor(x, y) {
        super(
            "../komodoBlack.png",
            x,
            y,
            [{ x: 0, y: 0, width: 195, height: 39, frameTimeIndex: 0, frameTimeMax: 1 }],
            0,
            0,
            1,
            1,
            0,
            [],
            []
        );

        this.timer = 0;          
        this.state = "fadeIn";   
        this.waitDuration = 1;   
    }

    step() {
        super.step();
        const dt = this.gameInstance.dt;
        if (this.state === "fadeIn") {
            this.alpha += dt;

            if (this.alpha >= 1) {
                this.alpha = 1;
                this.state = "wait";
                this.timer = 0;
            }
        }

        else if (this.state === "wait") {
            this.timer += dt;

            if (this.timer >= this.waitDuration) {
                this.state = "fadeOut";
            }
        }

        else if (this.state === "fadeOut") {
            this.alpha -= dt;

            if (this.alpha <= 0) {
                this.alpha = 0;
                this.state = "done";
                this.gameInstance.removeItem(this.arrayId,this.mother);
                this.gameInstance.addItem(new MainMenu(),this.mother);
            }
        }

        // ----- ENSUITE RENDER -----
    }
}

export default LogoFader;