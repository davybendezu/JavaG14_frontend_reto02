const menu = ["espresso", "cappuccino", "latte", "americano"];

function recibirPedido(producto) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (menu.includes(producto.toLowerCase())) {
        console.log(`Pedido recibido: ${producto}`);
        resolve(`Pedido recibido: ${producto}`);
      } else {
        console.log(`No tenemos ${producto} en el menú`);
        reject(`No tenemos ${producto} en el menú`);
      }
    }, 3000);
  });
}

function prepararCafe(mensajePrevio) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.2) {
        console.log("La máquina está rota, no se pudo preparar el café");
        reject("La máquina está rota, no se pudo preparar el café");
      } else {
        const producto = mensajePrevio.replace("Pedido recibido: ", "");
        console.log(`Café listo: ${producto}`);
        resolve(`☕ Café listo: ${producto}`);
      }
    }, 3000);
  });
}

async function procesarPedido(producto) {
  try {
    const resultado1 = await recibirPedido(producto);
    const resultado2 = await prepararCafe(resultado1);
    console.log(`✅ Entregado: ${resultado2}`);
    return { exito: true, paso1: resultado1, paso2: resultado2 };
  } catch (error) {
    console.log(`❌ Error: ${error}`);
    return { exito: false, error: String(error) };
  }
}
