//uso basico de funcao
function construirCasa() {
  console.log('construindo uma casa...');
}

construirCasa();

//funcao como valor em constante
 const somadaCasa = (area, base) => area + base;

    let resultado = somadaCasa(100, 200);
    console.log("a area da casa é de:", resultado,"m²");

//funcao como valor
    const moto = {
      marca: "Honda",
      acelerar(velocidade) {
        console.log(`A moto ${this.marca} esta acelerando a ${velocidade}km/h`);
      }
    }
    moto.acelerar(299);

//exempl de callbalck
const moto2 = {
  chamarAmigo: (nome, callback) => {
    console.log(`Eai ${nome}, bora um racha até minha casa?`);
    callback (nome);
  }
}

moto2.chamarAmigo(`Zaroline`, (nome) => {
  console.log("Quem perder lava a louça");
  console.log(`3,2,1... vai!`);
});