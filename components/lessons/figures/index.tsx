"use client";

import type { ComponentType } from "react";
import dynamic from "next/dynamic";
import type { FigureName } from "@/lib/lessons/figures.mjs";

// Registro de figuras. Cada tema se descarga solo cuando aparece una de sus tarjetas.
const loading = () => (
  <p className="py-24 text-center text-sm text-muted-fg">Cargando la imagen...</p>
);

const REGISTRY: Record<FigureName, ComponentType> = {
  "escritura-proceso": dynamic(() => import("./escritura").then((m) => m.Proceso), { loading }),
  "escritura-parrafo": dynamic(() => import("./escritura").then((m) => m.Parrafo), { loading }),
  "escritura-antes-despues": dynamic(() => import("./escritura").then((m) => m.AntesDespues), {
    loading,
  }),
  "foto-apertura": dynamic(() => import("./fotografia").then((m) => m.Apertura), { loading }),
  "foto-velocidad": dynamic(() => import("./fotografia").then((m) => m.Velocidad), { loading }),
  "foto-iso": dynamic(() => import("./fotografia").then((m) => m.Iso), { loading }),
  "foto-color-luz": dynamic(() => import("./fotografia").then((m) => m.ColorLuz), { loading }),
  "medios-tres-caminos": dynamic(() => import("./medios").then((m) => m.TresCaminos), { loading }),
  "medios-ruta-audio": dynamic(() => import("./medios").then((m) => m.RutaAudio), { loading }),
  "medios-divisor": dynamic(() => import("./medios").then((m) => m.Divisor), { loading }),
  "proyecto-cronograma": dynamic(() => import("./gestion").then((m) => m.Cronograma), { loading }),
  "proyecto-riesgos": dynamic(() => import("./gestion").then((m) => m.Riesgos), { loading }),
  "proyecto-tablero": dynamic(() => import("./gestion").then((m) => m.Tablero), { loading }),
  "lenguaje-que-fallo": dynamic(() => import("./lenguaje").then((m) => m.QueFallo), { loading }),
  "lenguaje-seis-elementos": dynamic(() => import("./lenguaje").then((m) => m.SeisElementos), {
    loading,
  }),
  "lenguaje-ruido": dynamic(() => import("./lenguaje").then((m) => m.Ruido), { loading }),
  "lenguaje-tres-modelos": dynamic(() => import("./lenguaje").then((m) => m.TresModelos), {
    loading,
  }),
  "lenguaje-lasswell": dynamic(() => import("./lenguaje").then((m) => m.LasswellAfiche), {
    loading,
  }),
  "lenguaje-no-verbal": dynamic(() => import("./lenguaje").then((m) => m.NoVerbal), { loading }),
  "lenguaje-ficha": dynamic(() => import("./lenguaje").then((m) => m.FichaPublico), { loading }),
  "lenguaje-claro": dynamic(() => import("./lenguaje").then((m) => m.ClaroCoherente), { loading }),
  "lenguaje-dos-publicos": dynamic(() => import("./lenguaje").then((m) => m.DosPublicos), {
    loading,
  }),
  "lenguaje-cuatro-medios": dynamic(() => import("./lenguaje").then((m) => m.CuatroMedios), {
    loading,
  }),
  "lenguaje-elegir-canal": dynamic(() => import("./lenguaje").then((m) => m.ElegirCanal), {
    loading,
  }),
  "lenguaje-combinar": dynamic(() => import("./lenguaje").then((m) => m.CombinarCanales), {
    loading,
  }),
  "escritura-acentuacion": dynamic(() => import("./escritura").then((m) => m.Acentuacion), {
    loading,
  }),
  "escritura-puntuacion": dynamic(() => import("./escritura").then((m) => m.Puntuacion), {
    loading,
  }),
  "escritura-hay-ahi": dynamic(() => import("./escritura").then((m) => m.HayAhiAy), { loading }),
  "escritura-cuatro-textos": dynamic(() => import("./escritura").then((m) => m.CuatroTextos), {
    loading,
  }),
  "escritura-persuasivo": dynamic(() => import("./escritura").then((m) => m.Persuasivo), {
    loading,
  }),
  "escritura-publicacion": dynamic(() => import("./escritura").then((m) => m.Publicacion), {
    loading,
  }),
  "escritura-leer-escuchar": dynamic(() => import("./escritura").then((m) => m.LeerEscuchar), {
    loading,
  }),
  "digital-tres-cambios": dynamic(() => import("./digital").then((m) => m.TresCambios), {
    loading,
  }),
  "digital-huella": dynamic(() => import("./digital").then((m) => m.Huella), { loading }),
  "digital-evaluar-fuente": dynamic(() => import("./digital").then((m) => m.EvaluarFuente), {
    loading,
  }),
  "digital-ram": dynamic(() => import("./digital").then((m) => m.RamAlmacenamiento), { loading }),
  "digital-nube": dynamic(() => import("./digital").then((m) => m.PaqueteNube), { loading }),
  "digital-formatos": dynamic(() => import("./digital").then((m) => m.Formatos), { loading }),
  "digital-comprime": dynamic(() => import("./digital").then((m) => m.Comprime), { loading }),
  "digital-carpetas": dynamic(() => import("./digital").then((m) => m.Carpetas), { loading }),
  "digital-nombre": dynamic(() => import("./digital").then((m) => m.NombreArchivo), { loading }),
  "digital-321": dynamic(() => import("./digital").then((m) => m.Respaldo321), { loading }),
  "digital-una-version": dynamic(() => import("./digital").then((m) => m.UnaVersion), { loading }),
  "digital-ia": dynamic(() => import("./digital").then((m) => m.UsoIA), { loading }),
  "digital-contrasena": dynamic(() => import("./digital").then((m) => m.FraseContrasena), {
    loading,
  }),
  "digital-dos-pasos": dynamic(() => import("./digital").then((m) => m.DosPasos), { loading }),
  "digital-phishing": dynamic(() => import("./digital").then((m) => m.Phishing), { loading }),
  "foto-encuadre": dynamic(() => import("./camara").then((m) => m.EncuadreVerdad), { loading }),
  "foto-camino-luz": dynamic(() => import("./camara").then((m) => m.CaminoLuz), { loading }),
  "foto-focales": dynamic(() => import("./camara").then((m) => m.Focales), { loading }),
  "foto-tercios": dynamic(() => import("./camara").then((m) => m.Tercios), { loading }),
  "foto-composicion": dynamic(() => import("./camara").then((m) => m.Composicion), { loading }),
  "foto-direccion-luz": dynamic(() => import("./camara").then((m) => m.DireccionLuz), { loading }),
  "foto-dura-suave": dynamic(() => import("./camara").then((m) => m.DuraSuave), { loading }),
  "foto-corte-retrato": dynamic(() => import("./camara").then((m) => m.CorteRetrato), { loading }),
  "foto-planos": dynamic(() => import("./camara").then((m) => m.Planos), { loading }),
  "foto-discrecion": dynamic(() => import("./camara").then((m) => m.Discrecion), { loading }),
  "foto-seleccion": dynamic(() => import("./camara").then((m) => m.Seleccion), { loading }),
  "foto-edicion": dynamic(() => import("./camara").then((m) => m.EdicionHonesta), { loading }),
  "foto-metadatos": dynamic(() => import("./camara").then((m) => m.Metadatos), { loading }),
  "diseno-tres-segundos": dynamic(() => import("./diseno").then((m) => m.TresSegundos), {
    loading,
  }),
  "diseno-elementos": dynamic(() => import("./diseno").then((m) => m.Elementos), { loading }),
  "diseno-principios": dynamic(() => import("./diseno").then((m) => m.Principios), { loading }),
  "diseno-jerarquia": dynamic(() => import("./diseno").then((m) => m.Jerarquia), { loading }),
  "diseno-rgb-cmyk": dynamic(() => import("./diseno").then((m) => m.RgbCmyk), { loading }),
  "diseno-armonias": dynamic(() => import("./diseno").then((m) => m.Armonias), { loading }),
  "diseno-texto-foto": dynamic(() => import("./diseno").then((m) => m.TextoFoto), { loading }),
  "diseno-tipografias": dynamic(() => import("./diseno").then((m) => m.Tipografias), { loading }),
  "diseno-reticula": dynamic(() => import("./diseno").then((m) => m.Reticula), { loading }),
  "diseno-proximidad": dynamic(() => import("./diseno").then((m) => m.Proximidad), { loading }),
  "diseno-sistema": dynamic(() => import("./diseno").then((m) => m.SistemaVisual), { loading }),
  "diseno-distancia": dynamic(() => import("./diseno").then((m) => m.DistanciaPieza), { loading }),
  "diseno-errores": dynamic(() => import("./diseno").then((m) => m.ErroresAfiche), { loading }),
  "diseno-capas": dynamic(() => import("./diseno").then((m) => m.Capas), { loading }),
  "diseno-exportar": dynamic(() => import("./diseno").then((m) => m.Exportar), { loading }),
  "diseno-medidas": dynamic(() => import("./diseno").then((m) => m.Medidas), { loading }),
  "sonido-propagacion": dynamic(() => import("./sonido").then((m) => m.Propagacion), { loading }),
  "sonido-frecuencia": dynamic(() => import("./sonido").then((m) => m.FrecuenciaAmplitud), {
    loading,
  }),
  "sonido-decibelios": dynamic(() => import("./sonido").then((m) => m.Decibelios), { loading }),
  "sonido-conversion": dynamic(() => import("./sonido").then((m) => m.Conversion), { loading }),
  "sonido-muestreo": dynamic(() => import("./sonido").then((m) => m.Muestreo), { loading }),
  "sonido-saturacion": dynamic(() => import("./sonido").then((m) => m.Saturacion), { loading }),
  "sonido-tipos-mic": dynamic(() => import("./sonido").then((m) => m.TiposMicrofono), { loading }),
  "sonido-patrones": dynamic(() => import("./sonido").then((m) => m.Patrones), { loading }),
  "sonido-distancia": dynamic(() => import("./sonido").then((m) => m.DistanciaMicrofono), {
    loading,
  }),
  "sonido-acople": dynamic(() => import("./sonido").then((m) => m.Acople), { loading }),
  "sonido-canal": dynamic(() => import("./sonido").then((m) => m.CanalConsola), { loading }),
  "sonido-ganancia": dynamic(() => import("./sonido").then((m) => m.Ganancia), { loading }),
  "sonido-conectores": dynamic(() => import("./sonido").then((m) => m.ConectoresAudio), {
    loading,
  }),
  "sonido-eq": dynamic(() => import("./sonido").then((m) => m.Ecualizador), { loading }),
  "sonido-compresor": dynamic(() => import("./sonido").then((m) => m.Compresor), { loading }),
  "sonido-mezcla": dynamic(() => import("./sonido").then((m) => m.Mezcla), { loading }),
  "sonido-radio": dynamic(() => import("./sonido").then((m) => m.LenguajeRadio), { loading }),
  "sonido-proyecto": dynamic(() => import("./sonido").then((m) => m.ProyectoAudio), { loading }),
  "video-escala": dynamic(() => import("./video").then((m) => m.EscalaPlanos), { loading }),
  "video-angulos": dynamic(() => import("./video").then((m) => m.Angulos), { loading }),
  "video-movimientos": dynamic(() => import("./video").then((m) => m.Movimientos), { loading }),
  "video-eje": dynamic(() => import("./video").then((m) => m.Eje180), { loading }),
  "video-aspecto": dynamic(() => import("./video").then((m) => m.RelacionAspecto), { loading }),
  "video-fps": dynamic(() => import("./video").then((m) => m.Fps), { loading }),
  "video-codec": dynamic(() => import("./video").then((m) => m.CodecContenedor), { loading }),
  "video-tres-puntos": dynamic(() => import("./video").then((m) => m.TresPuntos), { loading }),
  "video-audio-cerca": dynamic(() => import("./video").then((m) => m.AudioCerca), { loading }),
  "video-palmada": dynamic(() => import("./video").then((m) => m.Palmada), { loading }),
  "video-estructura": dynamic(() => import("./video").then((m) => m.EstructuraVideo), { loading }),
  "video-storyboard": dynamic(() => import("./video").then((m) => m.Storyboard), { loading }),
  "video-roles": dynamic(() => import("./video").then((m) => m.RolesVideo), { loading }),
  "video-flujo": dynamic(() => import("./video").then((m) => m.FlujoEdicion), { loading }),
  "video-linea-tiempo": dynamic(() => import("./video").then((m) => m.LineaTiempo), { loading }),
  "video-subtitulos": dynamic(() => import("./video").then((m) => m.Subtitulos), { loading }),
  "redes-casa": dynamic(() => import("./redes").then((m) => m.CasaPropia), { loading }),
  "redes-algoritmo": dynamic(() => import("./redes").then((m) => m.Algoritmo), { loading }),
  "redes-comunidad": dynamic(() => import("./redes").then((m) => m.AudienciaComunidad), {
    loading,
  }),
  "redes-dos-bien": dynamic(() => import("./redes").then((m) => m.DosBien), { loading }),
  "redes-cual": dynamic(() => import("./redes").then((m) => m.CualRed), { loading }),
  "redes-pilares": dynamic(() => import("./redes").then((m) => m.Pilares), { loading }),
  "redes-copy": dynamic(() => import("./redes").then((m) => m.CopyRedes), { loading }),
  "redes-calendario": dynamic(() => import("./redes").then((m) => m.CalendarioEditorial), {
    loading,
  }),
  "redes-responder": dynamic(() => import("./redes").then((m) => m.ResponderHoy), { loading }),
  "redes-moderar": dynamic(() => import("./redes").then((m) => m.Moderar), { loading }),
  "redes-a-quien": dynamic(() => import("./redes").then((m) => m.AQuienPasa), { loading }),
  "redes-alcance": dynamic(() => import("./redes").then((m) => m.AlcanceImpresiones), { loading }),
  "redes-tasa": dynamic(() => import("./redes").then((m) => m.TasaInteraccion), { loading }),
  "redes-retencion": dynamic(() => import("./redes").then((m) => m.Retencion), { loading }),
  "redes-objetivo": dynamic(() => import("./redes").then((m) => m.MedirObjetivo), { loading }),
  "equipo-tipos": dynamic(() => import("./equipos").then((m) => m.TiposEquipo), { loading }),
  "equipo-compatibilidad": dynamic(() => import("./equipos").then((m) => m.Compatibilidad), {
    loading,
  }),
  "equipo-inventario": dynamic(() => import("./equipos").then((m) => m.FichaInventario), {
    loading,
  }),
  "equipo-conectores": dynamic(() => import("./equipos").then((m) => m.ConectoresVideo), {
    loading,
  }),
  "equipo-distancia": dynamic(() => import("./equipos").then((m) => m.DistanciaCable), { loading }),
  "equipo-adaptador": dynamic(() => import("./equipos").then((m) => m.AdaptadorConversor), {
    loading,
  }),
  "equipo-computador": dynamic(() => import("./equipos").then((m) => m.PartesComputador), {
    loading,
  }),
  "equipo-ssd": dynamic(() => import("./equipos").then((m) => m.SsdHdd), { loading }),
  "obs-ventana": dynamic(() => import("./equipos").then((m) => m.VentanaObs), { loading }),
  "obs-capas": dynamic(() => import("./equipos").then((m) => m.CapasObs), { loading }),
  "obs-mkv": dynamic(() => import("./equipos").then((m) => m.GrabarMkv), { loading }),
  "equipo-encendido": dynamic(() => import("./equipos").then((m) => m.OrdenEncendido), { loading }),
  "equipo-cable": dynamic(() => import("./equipos").then((m) => m.EnrollarCable), { loading }),
  "equipo-despues": dynamic(() => import("./equipos").then((m) => m.DespuesCulto), { loading }),
  "prod-fases": dynamic(() => import("./produccion").then((m) => m.FasesProduccion), { loading }),
  "prod-concepto": dynamic(() => import("./produccion").then((m) => m.ConceptoCreativo), {
    loading,
  }),
  "prod-rodaje": dynamic(() => import("./produccion").then((m) => m.OrdenRodaje), { loading }),
  "prod-dia": dynamic(() => import("./produccion").then((m) => m.DiaGrabacion), { loading }),
  "prod-dirigir": dynamic(() => import("./produccion").then((m) => m.DirigirPersona), { loading }),
  "prod-tomas": dynamic(() => import("./produccion").then((m) => m.RegistroTomas), { loading }),
  "edicion-bruto-fino": dynamic(() => import("./produccion").then((m) => m.BrutoFino), { loading }),
  "edicion-tapar": dynamic(() => import("./produccion").then((m) => m.TaparCorte), { loading }),
  "prod-tipos": dynamic(() => import("./produccion").then((m) => m.TiposVideo), { loading }),
  "prod-verdad": dynamic(() => import("./produccion").then((m) => m.ContarSinExagerar), {
    loading,
  }),
  "prod-errores": dynamic(() => import("./produccion").then((m) => m.CuatroErrores), { loading }),
  "prod-miniatura": dynamic(() => import("./produccion").then((m) => m.Miniatura), { loading }),
  "prod-publico": dynamic(() => import("./produccion").then((m) => m.PruebaPublico), { loading }),
  "voz-respirar": dynamic(() => import("./radio").then((m) => m.RespirarAbdomen), { loading }),
  "voz-melodia": dynamic(() => import("./radio").then((m) => m.MelodiaVoz), { loading }),
  "voz-guion": dynamic(() => import("./radio").then((m) => m.GuionMarcado), { loading }),
  "radio-guiones": dynamic(() => import("./radio").then((m) => m.TresGuiones), { loading }),
  "radio-oido": dynamic(() => import("./radio").then((m) => m.EscribirOido), { loading }),
  "radio-pregunta": dynamic(() => import("./radio").then((m) => m.PreguntaAbierta), { loading }),
  "radio-quince": dynamic(() => import("./radio").then((m) => m.QuinceMinutos), { loading }),
  "radio-cuarto": dynamic(() => import("./radio").then((m) => m.CuartoGrabar), { loading }),
  "radio-doble": dynamic(() => import("./radio").then((m) => m.DobleGrabacion), { loading }),
  "radio-limpiar": dynamic(() => import("./radio").then((m) => m.LimpiarVoz), { loading }),
  "radio-audiencia": dynamic(() => import("./radio").then((m) => m.QuienEscucha), { loading }),
  "radio-parrilla": dynamic(() => import("./radio").then((m) => m.ParrillaRadio), { loading }),
  "radio-piloto": dynamic(() => import("./radio").then((m) => m.RutaPiloto), { loading }),
  "radio-distraccion": dynamic(() => import("./radio").then((m) => m.DondeSeDistrajo), { loading }),
  "nota-hecho-opinion": dynamic(() => import("./periodismo").then((m) => m.HechoOpinion), {
    loading,
  }),
  "nota-generos": dynamic(() => import("./periodismo").then((m) => m.CuatroGeneros), { loading }),
  "nota-seis": dynamic(() => import("./periodismo").then((m) => m.SeisPreguntas), { loading }),
  "nota-cadena": dynamic(() => import("./periodismo").then((m) => m.CadenaCifra), { loading }),
  "nota-inversa": dynamic(() => import("./periodismo").then((m) => m.BusquedaInversa), { loading }),
  "nota-partes": dynamic(() => import("./periodismo").then((m) => m.PartesNoticia), { loading }),
  "nota-piramide": dynamic(() => import("./periodismo").then((m) => m.PiramideInvertida), {
    loading,
  }),
  "nota-citas": dynamic(() => import("./periodismo").then((m) => m.CitarBien), { loading }),
  "nota-comunicado": dynamic(() => import("./periodismo").then((m) => m.ComunicadoPartes), {
    loading,
  }),
  "nota-cual": dynamic(() => import("./periodismo").then((m) => m.QueTexto), { loading }),
  "nota-tono": dynamic(() => import("./periodismo").then((m) => m.TonoFormal), { loading }),
  "nota-boletin": dynamic(() => import("./periodismo").then((m) => m.BoletinPaginas), { loading }),
  "nota-editor": dynamic(() => import("./periodismo").then((m) => m.EditorTrabajo), { loading }),
  "nota-verificar": dynamic(() => import("./periodismo").then((m) => m.VerificacionFinal), {
    loading,
  }),
  "sistema-partes": dynamic(() => import("./sistemas").then((m) => m.PartesSistema), { loading }),
  "sistema-zona": dynamic(() => import("./sistemas").then((m) => m.ZonaSegura), { loading }),
  "sistema-local": dynamic(() => import("./sistemas").then((m) => m.FijoLocal), { loading }),
  "narrativa-secuencia": dynamic(() => import("./sistemas").then((m) => m.SecuenciaGrafica), {
    loading,
  }),
  "narrativa-forma": dynamic(() => import("./sistemas").then((m) => m.FormaInfografia), {
    loading,
  }),
  "narrativa-cifra": dynamic(() => import("./sistemas").then((m) => m.ParrafoCifra), { loading }),
  "digital-modulos": dynamic(() => import("./sistemas").then((m) => m.DisenoModular), { loading }),
  "digital-carrusel": dynamic(() => import("./sistemas").then((m) => m.CarruselPartes), {
    loading,
  }),
  "digital-estirar": dynamic(() => import("./sistemas").then((m) => m.NoEstirar), { loading }),
  "archivos-campana": dynamic(() => import("./sistemas").then((m) => m.CarpetaCampana), {
    loading,
  }),
  "archivos-vector": dynamic(() => import("./sistemas").then((m) => m.VectorPixel), { loading }),
  "archivos-plantilla": dynamic(() => import("./sistemas").then((m) => m.PlantillaBloqueada), {
    loading,
  }),
  "campana-idea": dynamic(() => import("./sistemas").then((m) => m.UnaIdeaGrafica), { loading }),
  "campana-fases": dynamic(() => import("./sistemas").then((m) => m.FasesCampana), { loading }),
  "campana-tipos": dynamic(() => import("./sistemas").then((m) => m.TiposCampana), { loading }),
  "vivo-verbos": dynamic(() => import("./vivo").then((m) => m.TresVerbos), { loading }),
  "vivo-camino": dynamic(() => import("./vivo").then((m) => m.CaminoSenal), { loading }),
  "vivo-clave": dynamic(() => import("./vivo").then((m) => m.ClaveTransmision), { loading }),
  "vivo-subida": dynamic(() => import("./vivo").then((m) => m.SubidaInternet), { loading }),
  "vivo-guion": dynamic(() => import("./vivo").then((m) => m.GuionServicio), { loading }),
  "vivo-oracion": dynamic(() => import("./vivo").then((m) => m.MomentoOracion), { loading }),
  "vivo-perfil": dynamic(() => import("./vivo").then((m) => m.PerfilColeccion), { loading }),
  "vivo-ajustes": dynamic(() => import("./vivo").then((m) => m.AjustesSalida), { loading }),
  "vivo-medidor": dynamic(() => import("./vivo").then((m) => m.MedidorObs), { loading }),
  "vivo-mezclas": dynamic(() => import("./vivo").then((m) => m.MezclaDoble), { loading }),
  "vivo-desfase": dynamic(() => import("./vivo").then((m) => m.DesfaseAudio), { loading }),
  "vivo-cuenta": dynamic(() => import("./vivo").then((m) => m.CuentaAtras), { loading }),
  "vivo-diagnostico": dynamic(() => import("./vivo").then((m) => m.Diagnostico), { loading }),
  "vivo-caida": dynamic(() => import("./vivo").then((m) => m.SeCayoInternet), { loading }),
  "vivo-simulacion": dynamic(() => import("./vivo").then((m) => m.QuinceSimulacion), { loading }),
  "vivo-respuesta": dynamic(() => import("./vivo").then((m) => m.RespuestaFalla), { loading }),
  "plan-dofa": dynamic(() => import("./estrategia").then((m) => m.MatrizDofa), { loading }),
  "plan-objetivo": dynamic(() => import("./estrategia").then((m) => m.ObjetivoPartes), { loading }),
  "plan-publicos": dynamic(() => import("./estrategia").then((m) => m.TresPublicos), { loading }),
  "plan-pilares": dynamic(() => import("./estrategia").then((m) => m.VeintePublicaciones), {
    loading,
  }),
  "plan-trimestre": dynamic(() => import("./estrategia").then((m) => m.Trimestre), { loading }),
  "plan-horas": dynamic(() => import("./estrategia").then((m) => m.HorasEquipo), { loading }),
  "plan-lema": dynamic(() => import("./estrategia").then((m) => m.DelProblemaLema), { loading }),
  "plan-curva": dynamic(() => import("./estrategia").then((m) => m.CurvaCampana), { loading }),
  "plan-ficha": dynamic(() => import("./estrategia").then((m) => m.FichaOficial), { loading }),
  "plan-camino": dynamic(() => import("./estrategia").then((m) => m.CaminoInvitado), { loading }),
  "plan-madre": dynamic(() => import("./estrategia").then((m) => m.PiezaMadre), { loading }),
  "plan-palabras": dynamic(() => import("./estrategia").then((m) => m.PalabrasAfuera), { loading }),
  "plan-servicio": dynamic(() => import("./estrategia").then((m) => m.MostrarServicio), {
    loading,
  }),
  "plan-aprobar": dynamic(() => import("./estrategia").then((m) => m.AntesPublicar), { loading }),
  "plan-indicadores": dynamic(() => import("./estrategia").then((m) => m.CuatroIndicadores), {
    loading,
  }),
  "plan-enteraron": dynamic(() => import("./estrategia").then((m) => m.ComoSeEntero), { loading }),
  "plan-informe": dynamic(() => import("./estrategia").then((m) => m.InformePagina), { loading }),
  "lider-lugar": dynamic(() => import("./liderazgo").then((m) => m.LugarLider), { loading }),
  "lider-limites": dynamic(() => import("./liderazgo").then((m) => m.HastaDonde), { loading }),
  "lider-repartir": dynamic(() => import("./liderazgo").then((m) => m.RepartirCarga), { loading }),
  "lider-invitar": dynamic(() => import("./liderazgo").then((m) => m.AQuienInvito), { loading }),
  "lider-etapas": dynamic(() => import("./liderazgo").then((m) => m.EscalonesEquipo), { loading }),
  "lider-bienvenida": dynamic(() => import("./liderazgo").then((m) => m.PrimerDia), { loading }),
  "lider-organigrama": dynamic(() => import("./liderazgo").then((m) => m.OrganigramaEquipo), {
    loading,
  }),
  "lider-tres": dynamic(() => import("./liderazgo").then((m) => m.TresPersonas), { loading }),
  "lider-turnos": dynamic(() => import("./liderazgo").then((m) => m.TurnosMes), { loading }),
  "lider-delegar": dynamic(() => import("./liderazgo").then((m) => m.CuatroPasosDelegar), {
    loading,
  }),
  "lider-corregir": dynamic(() => import("./liderazgo").then((m) => m.CorregirBien), { loading }),
  "lider-menores": dynamic(() => import("./liderazgo").then((m) => m.MentoriaMenores), { loading }),
  "lider-conflicto": dynamic(() => import("./liderazgo").then((m) => m.TresPasosConflicto), {
    loading,
  }),
  "lider-desgaste": dynamic(() => import("./liderazgo").then((m) => m.SenalesDesgaste), {
    loading,
  }),
  "lider-semaforo": dynamic(() => import("./liderazgo").then((m) => m.SemaforoLider), { loading }),
  "lider-matriz": dynamic(() => import("./liderazgo").then((m) => m.MatrizHabilidades), {
    loading,
  }),
  "lider-ano": dynamic(() => import("./liderazgo").then((m) => m.AnoFormacion), { loading }),
  "lider-relevo": dynamic(() => import("./liderazgo").then((m) => m.RelevoRoles), { loading }),
  "admin-mision": dynamic(() => import("./administracion").then((m) => m.MisionVision), {
    loading,
  }),
  "admin-alineado": dynamic(() => import("./administracion").then((m) => m.PlanDentroPlan), {
    loading,
  }),
  "admin-prioridad": dynamic(() => import("./administracion").then((m) => m.ImpactoEsfuerzo), {
    loading,
  }),
  "admin-fila": dynamic(() => import("./administracion").then((m) => m.FilaPlan), { loading }),
  "admin-cargas": dynamic(() => import("./administracion").then((m) => m.AnoCargas), { loading }),
  "admin-trimestres": dynamic(() => import("./administracion").then((m) => m.MetasTrimestre), {
    loading,
  }),
  "admin-gastos": dynamic(() => import("./administracion").then((m) => m.TresGastos), { loading }),
  "admin-cotizar": dynamic(() => import("./administracion").then((m) => m.TresCotizaciones), {
    loading,
  }),
  "admin-compra": dynamic(() => import("./administracion").then((m) => m.RutaCompra), { loading }),
  "admin-prestamo": dynamic(() => import("./administracion").then((m) => m.HojaPrestamo), {
    loading,
  }),
  "admin-correo": dynamic(() => import("./administracion").then((m) => m.CorreoInstitucional), {
    loading,
  }),
  "admin-tablero": dynamic(() => import("./administracion").then((m) => m.TableroGestion), {
    loading,
  }),
  "admin-informes": dynamic(() => import("./administracion").then((m) => m.MensualAnual), {
    loading,
  }),
  "admin-distrito": dynamic(() => import("./administracion").then((m) => m.IdaVueltaDistrito), {
    loading,
  }),
};

/** Figura de una tarjeta visual, con su descripción para quien usa lector de pantalla. */
export function LessonFigure({ name, alt }: { name: FigureName; alt: string }) {
  const Figure = REGISTRY[name];
  return (
    <div role="img" aria-label={alt}>
      <Figure />
    </div>
  );
}
