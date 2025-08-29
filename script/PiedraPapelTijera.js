(function() {
  const opciones = ["piedra", "papel", "tijera"];

  let jugador = parseInt(prompt("ingrese: 1 = piedra, 2 = papel, 3 = tijera"));

  if (isNaN(jugador) || jugador < 1 || jugador > 3) {
    alert("opcion no valida");
    return;
  }

  let jugadaJugador = opciones[jugador - 1];
  let computadora = Math.floor(Math.random() * 3); // 0,1,2
  let jugadaComputadora = opciones[computadora];

  let resultado = "";

  if (jugadaJugador === jugadaComputadora) {
    resultado = "empate";
  } else if (
    (jugadaJugador === "piedra" && jugadaComputadora === "tijera") ||
    (jugadaJugador === "papel" && jugadaComputadora === "piedra") ||
    (jugadaJugador === "tijera" && jugadaComputadora === "papel")
  ) {
    resultado = "ganaste";
  } else {
    resultado = "perdiste";
  }

  alert(`Tú elegiste: ${jugadaJugador}\nComputadora: ${jugadaComputadora}\nResultado: ${resultado}`);
})();