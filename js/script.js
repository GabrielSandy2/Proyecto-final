document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Elementos de los Deslizadores (Barras)
    const sliderReserva = document.getElementById("reserva-inicial");
    const sliderConsumo = document.getElementById("consumo-diario");
    const sliderReabastecimiento = document.getElementById("reabastecimiento");
    const sliderCritico = document.getElementById("nivel-critico");

    // 2. Elementos de los Números Indicadores (Etiquetas al lado de las barras)
    const valReserva = document.getElementById("val-reserva");
    const valConsumo = document.getElementById("val-consumo");
    const valReabastecimiento = document.getElementById("val-reabastecimiento");
    const valCritico = document.getElementById("val-critico");

    // 3. Elementos de salida del Dashboard
    const txtDiasTotales = document.getElementById("txt-dias-totales");
    const txtReservaFinal = document.getElementById("txt-reserva-final");
    const txtDiaCritico = document.getElementById("txt-dia-critico");
    const cardAlerta = document.getElementById("card-alerta");
    const tablaResultadosDinamica = document.getElementById("tabla-resultados-dinamica");
    const btnLimpiar = document.getElementById("btn-limpiar");
    const btnCargarPrueba = document.getElementById("btn-cargar-prueba");

    // ==========================================================================
    // FUNCIÓN PRINCIPAL DE SIMULACIÓN MATEMÁTICA CON GRÁFICO FINANCIERO
    // ==========================================================================
    function ejecutarSimulacion() {
        // Capturamos los valores directamente de las barras en tiempo real
        const reservaInicial = parseFloat(sliderReserva.value);
        const consumoDiario = parseFloat(sliderConsumo.value);
        const reabastecimiento = parseFloat(sliderReabastecimiento.value);
        const nivelCritico = parseFloat(sliderCritico.value);

        // Actualizamos las etiquetas de número para que se muevan idénticas a las barras
        valReserva.textContent = reservaInicial;
        valConsumo.textContent = consumoDiario;
        valReabastecimiento.textContent = reabastecimiento;
        valCritico.textContent = nivelCritico;

        // Estructura para registrar los datos que usará el gráfico (Inicia con el valor base)
        let historicoReserva = [reservaInicial]; 

        // Validación de flujo infinito sostenible
        if (consumoDiario <= reabastecimiento) {
            txtDiasTotales.textContent = "∞";
            txtReservaFinal.textContent = "Estable";
            txtDiaCritico.textContent = "Nunca";
            cardAlerta.style.setProperty("background-color", "#1abc9c", "important");
            cardAlerta.style.setProperty("color", "white", "important");
            tablaResultadosDinamica.innerHTML = "<p class='resultado-esperado-nota'>El abastecimiento diario supera o iguala la demanda. Stock infinito.</p>";
            
            // Dibujar gráfico plano/estable en caso de infinito
            dibujarGraficoStock([reservaInicial], consumoDiario, reabastecimiento, nivelCritico);
            return;
        }

        let reservaActual = reservaInicial;
        let dia = 0;
        let diaEnQueLlegaACritico = "No detectado";
        let yaAlertoCritico = false;
        let htmlContenidoDias = `<div class="grid-dias-dinamico">`;

        // Bucle matemático de control de stock (Se detiene al tocar el nivel crítico)
        while (reservaActual > nivelCritico) {
            dia++;
            reservaActual = reservaActual + reabastecimiento - consumoDiario;

            if (reservaActual < 0) reservaActual = 0;
            
            // Guardamos el comportamiento de este día para enviarlo al Canvas
            historicoReserva.push(reservaActual);

            let claseCritica = "";
            if (reservaActual <= nivelCritico) {
                claseCritica = "critico";
                if (!yaAlertoCritico) {
                    diaEnQueLlegaACritico = `Día ${dia}`;
                    yaAlertoCritico = true;
                }
            }

            htmlContenidoDias += `
                <div class="mini-card-dia ${claseCritica}">
                    <strong>Día ${dia}</strong>
                    <p>${reservaActual.toFixed(0)} Lts</p>
                </div>
            `;
        }

        htmlContenidoDias += `</div>`;

        // Renderizado dinámico en pantalla de métricas superiores
        txtDiasTotales.textContent = `${dia} días`;
        txtReservaFinal.textContent = `${reservaActual.toFixed(0)} L`;
        txtDiaCritico.textContent = diaEnQueLlegaACritico;
        tablaResultadosDinamica.innerHTML = htmlContenidoDias;

        // Estilos dinámicos basados en la alerta de crisis
        if (yaAlertoCritico) {
            cardAlerta.style.setProperty("background-color", "#e74c3c", "important");
            cardAlerta.style.setProperty("color", "white", "important");
        } else {
            cardAlerta.style.setProperty("background-color", "#2c3e50", "important");
            cardAlerta.style.setProperty("color", "white", "important");
        }

        // LLAMADA AL MOTOR GRÁFICO FINANCIERO
        dibujarGraficoStock(historicoReserva, consumoDiario, reabastecimiento, nivelCritico);
    }

    // ==========================================================================
    // FUNCIÓN DE RENDERIZADO DEL CANVAS (ESTILO ACCIONES DE MERCADO ROJO/VERDE)
    // ==========================================================================
    function dibujarGraficoStock(datos, consumo, reabastecer, limiteCritico) {
        const canvas = document.getElementById("canvas-grafico");
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        
        // Ajustar ancho real del lienzo dinámicamente al contenedor de la tarjeta
        canvas.width = canvas.parentElement.clientWidth;
        const ancho = canvas.width;
        const alto = canvas.height;
        
        // Limpiar el lienzo en cada movimiento para redibujar de cero
        ctx.clearRect(0, 0, ancho, alto);
        
        // Encontrar el valor máximo para escalar de forma proporcional las barras
        const maxValor = Math.max(...datos, 5000) * 1.1; 
        const totalPuntos = datos.length;
        const margenIzquierdo = 60;
        const margenInferior = 30;
        const areaDibujoAncho = ancho - margenIzquierdo - 20;
        const areaDibujoAlto = alto - margenInferior - 10;
        
        // 1. Dibujar líneas de cuadrícula grises de referencia en el fondo
        ctx.strokeStyle = "#e2e8f0";
        ctx.lineWidth = 1;
        ctx.fillStyle = "#7f8c8d";
        ctx.font = "10px sans-serif";
        
        for (let i = 0; i <= 4; i++) {
            const refValor = (maxValor * (i / 4));
            const y = alto - margenInferior - (refValor / maxValor) * areaDibujoAlto;
            
            ctx.beginPath();
            ctx.moveTo(margenIzquierdo, y);
            ctx.lineTo(ancho, y);
            ctx.stroke();
            
            // Texto indicador del Eje Y (Litros)
            ctx.fillText(`${refValor.toFixed(0)}L`, 10, y + 4);
        }

        // 2. Dibujar Línea Roja Punteada del Nivel Crítico Seteado
        const yCritica = alto - margenInferior - (limiteCritico / maxValor) * areaDibujoAlto;
        ctx.strokeStyle = "rgba(231, 76, 60, 0.6)";
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 4]); // Estilo punteado de advertencia económica
        ctx.beginPath();
        ctx.moveTo(margenIzquierdo, yCritica);
        ctx.lineTo(ancho, yCritica);
        ctx.stroke();
        ctx.setLineDash([]); // Resetear patrón de líneas
        
        // 3. Dibujar las Barras Dinámicas (Verde si sube, Rojo si baja)
        const anchoBarra = Math.max(2, (areaDibujoAncho / totalPuntos) - 6);
        
        for (let i = 0; i < totalPuntos; i++) {
            const x = margenIzquierdo + (i * (areaDibujoAncho / totalPuntos)) + 2;
            const yValor = (datos[i] / maxValor) * areaDibujoAlto;
            const y = alto - margenInferior - yValor;
            
            // Decisión de Color Estilo Velas de Acciones
            if (i === 0) {
                ctx.fillStyle = "#cbd5e1"; // Barra inicial del Día 0 (Gris neutral)
            } else {
                // Comparamos el stock de hoy con el del día anterior
                if (datos[i] >= datos[i - 1]) {
                    ctx.fillStyle = "#2ecc71"; // Verde financiero si subió o se mantuvo igual
                } else {
                    ctx.fillStyle = "#e74c3c"; // Rojo financiero si bajó el inventario
                }
            }
            
            // Dibujar la barra sólida en el plano
            ctx.fillRect(x, y, anchoBarra, yValor);
            
            // Colocar etiquetas en el Eje X (Controla que no se encimen si son muchos días)
            if (totalPuntos < 15 || i % Math.ceil(totalPuntos / 10) === 0) {
                ctx.fillStyle = "#7f8c8d";
                ctx.fillText(i === 0 ? "Inicio" : `D${i}`, x, alto - 10);
            }
        }
    }

    // ==========================================================================
    // 4. ASIGNACIÓN DE EVENTOS "INPUT" Y BOTONES
    // ==========================================================================
    sliderReserva.addEventListener("input", ejecutarSimulacion);
    sliderConsumo.addEventListener("input", ejecutarSimulacion);
    sliderReabastecimiento.addEventListener("input", ejecutarSimulacion);
    sliderCritico.addEventListener("input", ejecutarSimulacion);

    // Botón Restablecer Valores
    btnLimpiar.addEventListener("click", () => {
        sliderReserva.value = 10000;
        sliderConsumo.value = 1200;
        sliderReabastecimiento.value = 300;
        sliderCritico.value = 2000;
        ejecutarSimulacion(); 
    });

    // Botón Cargar Caso de Prueba Opcional
    if (btnCargarPrueba) {
        btnCargarPrueba.addEventListener("click", () => {
            sliderReserva.value = 10000;
            sliderConsumo.value = 1200;
            sliderReabastecimiento.value = 300;
            sliderCritico.value = 2000;
            ejecutarSimulacion();
        });
    }

    // Inicializar simulación automática en el primer render de pantalla
    ejecutarSimulacion();
});