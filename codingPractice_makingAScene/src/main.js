// Code Practice: Making a Scene
// Name: Sophia Rainiel Arevalo Aguado
// Date:  January 12th, 2025

"use strict"

let config = {
    type: Phaser.AUTO,
    // scene even if there are multipule
    //wants the name of the class itself in an array
    //order matters in the array
    scene: [MainMenu, Play]
}

let game = new Phaser.Game(config)