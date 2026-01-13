class MainMenu extends Phaser.Scene{
    constructor(){
        super("mainmenuScene")
        console.log("MainMenu: constructor")
    }

    // variables are made in sequensial order
    init(){
        console.log("MainMenu: init")
        // this. = bind this property (EXP) to current object context (scene)
        this.HP = 100
        this.EXP = 0
        // ` = string literal
        // ${} prints in line
        console.log(`HP: ${this.HP} EXP: ${this.EXP}`)
        console.log(this)
    }

    create(){
        console.log("MainMenu: create")

        // locally scopes
        // object literal
        let playerStats = {
            HP: this.HP,
            EXP: this.EXP
        }

        // dot notation to access object variables
        // console.log(playerStats.HP)

        // use scene key used in super call for scene you want to start
        // when passing in phaser, must be packed in an object
        // starts scene and kills the invoking scene
        this.scene.start("playScene", playerStats)
    }
}