class Play extends Phaser.Scene{
    constructor(){
        super("playScene")
        // loging smth to the console from the browser
        console.log("Play: constructor")

    }

    init(stats){
        console.log("Play: init")
        this.HP = stats.HP
        this.EXP = stats.EXP
    }

    create(){
        console.log("Play: create")
        console.log(`HP: ${this.HP} EXP: ${this.EXP}`)
        // will return undefinied, as it's out of scope
        // does not exist in this context. (unless a passed object)
        // ex/ MainMenu --> create(){playerStats}

        // Adds scene without adding it
        this.scene.add("statsoverlayScene", StatsOverlay, false)
        //Starts the scene without killing the scene invokinig it
        this.scene.launch("statsoverlayScene")
    }

    update(){
        // console.log("Play: update")
    }
}