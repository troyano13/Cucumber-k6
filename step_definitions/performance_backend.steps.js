import { Given, When, Then } from "@cucumber/cucumber";
import { spawn } from "child_process";
import fs from "fs";


let k6Output = "";
let k6Error = "";
let k6ExitCode = 0;



function ejecutarK6Script(script, vus, iter) {
  return new Promise((resolve, reject) => {
    let k6Output = "";
    let k6Error = "";

    const k6 = spawn("k6", ["run", `${process.cwd()}/k6/${script}`, "--quiet"], {

      //const k6 = spawn("k6", ["run", `k6/${script}`, "--quiet"], {
      env: {
        ...process.env,
        VUS: vus.toString(),
        ITER: iter.toString(),
      },
    });

    k6.stdout.on("data", (data) => {
      k6Output += data.toString();
    });

    k6.stderr.on("data", (data) => {
      k6Error += data.toString();
    });

    k6.on("close", (code) => {
      if (code !== 0) {
        reject(new Error(`K6 falló con código ${code}: ${k6Error}`));
      } else {
        resolve(k6Output);
      }
    });
  });
}



import path from 'path';


export function ejecutarK6(script, vus, iter, context = {}) {
  return new Promise((resolve, reject) => {
    // Ruta ABSOLUTA correcta del script
    const scriptPath = path.join(process.cwd(), script);

    let output = '';

    const { endpoint, metodo, status, campo } = context;

    const args = [
      'run',
      scriptPath,
      '--quiet',
      '--insecure-skip-tls-verify' // NECESARIO para 8451
    ];

    const env = {
      ...process.env,
      VUS: String(vus),
      ITER: String(iter),
      URL: endpoint || '',
      METHOD: metodo || 'GET',
      STATUS: status || '200',
      FIELD: campo || '',
    };

    const k6 = spawn('k6', args, { env });

    k6.stdout.on('data', (data) => {
      output += data.toString();
    });

    k6.stderr.on('data', (data) => {
      console.error('[K6 ERROR]', data.toString());
    });

    k6.on('close', (code) => {
      if (code !== 0) {
        reject(new Error(`K6 terminó con código ${code}`));
      } else {
        resolve(output);
      }
    });
  });
}


Given('un sitio con capacidad configurada', function () {

});



 When(
   'ejecuto el test {string} con {int} usuario y {int} iteraciones',
   { timeout: 120000 },
   async function (script, vus, iter) {
     console.log(`Ejecutando K6: ${script}`);
     this.k6Output = await ejecutarK6(script, vus, iter, this);
     console.log('Resultados capturados correctamente');
   }
 );



Given(
  'que tengo el endpoint {string} con método {string} y status {string} y campo esperado {string}',
  function (endpoint, metodo, status, campo) {
    this.endpoint = endpoint;
    this.metodo = metodo;
    this.status = status;
    this.campo = campo;
  }
);


Then('la validación en tiempo real debe responder en menos de {int} segundos', function (tiempo) {
  console.log(` Validando que el tiempo de respuesta sea menor a ${tiempo}s`);

  //  Leer el archivo exportado por K6
  const summary = JSON.parse(fs.readFileSync("summary.json", "utf-8"));
  const p95 = summary.metrics.http_req_duration["p(95)"] / 1000; // convertir ms a segundos

  console.log(` p(95): ${p95}s (límite: ${tiempo}s)`);

  if (p95 > tiempo) {
    throw new Error(` Tiempo de respuesta (${p95}s) excede el límite de ${tiempo}s`);
  } else {
    console.log(" Tiempo de respuesta dentro del límite");
  }
});


Then("la API debe responder en menos de {string} de tiempo", { timeout: 120000 }, function (tiempoMaximo) {
  if (!this.k6Output || this.k6Output.trim() === "") {
    throw new Error("No se encontró el resultado de K6.");
  }

  console.log("Resultado K6:\n", this.k6Output);

  // Ejemplo simple: buscar un promedio de tiempo de respuesta
  const match = this.k6Output.match(/http_req_duration.*?avg=(\d+(\.\d+)?)/);
  if (match) {
    const tiempo = parseFloat(match[1]);
    if (tiempo > parseFloat(tiempoMaximo) * 1000) {
      throw new Error(`El tiempo de respuesta (${tiempo} ms) supera el máximo permitido.`);
    }
  } else {
    throw new Error("No se pudo extraer el tiempo de respuesta de la salida de K6.");
  }
});