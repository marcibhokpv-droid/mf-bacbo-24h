
const CONFIG = {
  mode: "SIMULATION",
  stopLoss: 20,
  stopGain: 10,
  initialBalance: 20
};

function startMonitor() {
  console.log("================================");
  console.log("       MF BACBO 24H");
  console.log("================================");

  console.log("Modo:", CONFIG.mode);
  console.log("Saldo virtual:", CONFIG.initialBalance);
  console.log("Stop Loss:", CONFIG.stopLoss);
  console.log("Stop Gain:", CONFIG.stopGain);

  if (CONFIG.mode !== "SIMULATION") {
    throw new Error("Modo não autorizado!");
  }

  console.log("Monitor iniciado com segurança.");
  console.log("Nenhuma aposta será realizada.");
  console.log("Aguardando fonte independente de resultados.");
  console.log("================================");
}

try {
  startMonitor();
} catch (error) {
  console.error("ERRO:", error.message);
  process.exitCode = 1;
}
