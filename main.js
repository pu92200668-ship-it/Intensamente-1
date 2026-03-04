const config = {

type: Phaser.AUTO,// es mayusculas 
width: 370,
height: 640,
parent: "juego",
backgroundColor: "#e7008a",
scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH
},

scene: {

create: crear

}

};

const game = new Phaser.Game(config);

let boton;
let contador = 0;
let textoContador;
let textoEstado;

let colores = [
    0x0000ff,
    0xff0000,
    0x00ff00,
    0xffff00,
    0xff00ff
]

let indiceColor = 0;
let juegoTerminado = false;

function crear(){

boton = this.add.circle(200, 300, 100, colores[indiceColor]);//cuadrado por rombo
boton.setInteractive();

this.add.text(150, 300, "Haz clic", {
    fontSize: "20px",
    color: "#ffffff"
});

textoContador = this.add.text(140, 50, "Clics: 0", {
    fontSize: "24px",
    color: "#ffffff"
});

textoEstado = this.add.text(110, 90, "", {
    fontSize: "24px",
    color: "#000000"
});

boton.on("pointerdown", cambiarColor)

}



function cambiarColor(){

if (juegoTerminado === true) return// no tenia ===

boton.scene.tweens.add({// no tenia el boton

targets: boton,
scaleX: 1.2,
scaleY: 1.2,
duration: 100,
yoyo: true

});

contador = contador + 1;

textoContador.setText("Clics: " + contador);

indiceColor = indiceColor + 1;

boton.fillColor = colores[indiceColor];//faltaba

if (indiceColor >= colores.length - 1) {//est

textoEstado.setText("¡Ganaste!");

boton.disableInteractive();

juegoTerminado = true;//  = extra

}
return

}




