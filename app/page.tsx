"use client";

import { useEffect, useMemo, useState } from "react";

type Check = { id: string; label: string; detail?: string };

const before: Check[] = [
  { id: "b1", label: "Llegar 30 minutos antes", detail: "Encender, revisar conexiones y hacer pruebas sin prisa." },
  { id: "b2", label: "Encender la SZ-6200U y después la computadora", detail: "Los canales 4, 5 y 6 deben iniciar bajos; subirlos durante la prueba." },
  { id: "b3", label: "Probar los tres micrófonos", detail: "Canal 4: presidente/atril · Canal 5: lector · Canal 6: inalámbrico." },
  { id: "b4", label: "Revisar la batería del micrófono inalámbrico" },
  { id: "b5", label: "Abrir JW Library y Zoom" },
  { id: "b6", label: "Confirmar altavoz, micrófono y cámara correctos en Zoom" },
  { id: "b7", label: "Descargar y probar todos los videos, imágenes y canciones" },
  { id: "b8", label: "Probar ida y vuelta del audio de Zoom", detail: "El salón debe oír Zoom y Zoom debe oír el salón." },
  { id: "b9", label: "Un minuto antes: silenciar a todos", detail: "Desactivar “Permitir que los participantes reactiven su micrófono”." },
];

const after: Check[] = [
  { id: "a1", label: "Apagar la cámara del Salón en Zoom" },
  { id: "a2", label: "Cerrar la reunión de Zoom a la hora acordada" },
  { id: "a3", label: "Cerrar JW Library, Zoom y demás programas" },
  { id: "a4", label: "Buscar actualizaciones de Windows", detail: "Configuración → Windows Update → Buscar actualizaciones." },
  { id: "a5", label: "Actualizar JW Library y demás aplicaciones", detail: "Microsoft Store → Biblioteca → Obtener actualizaciones. En Zoom: perfil → Buscar actualizaciones, si aparece." },
  { id: "a6", label: "Reiniciar si una actualización lo solicita", detail: "Nunca dejar un reinicio pendiente para el día de la siguiente reunión." },
  { id: "a7", label: "Apagar desde Inicio → Encendido → Apagar", detail: "No desconectar la corriente ni mantener presionado el botón salvo emergencia." },
  { id: "a8", label: "Bajar canales 4, 5 y 6; apagar la planta al final" },
];

const sources = [
  ["S-144-S 3/24", "Reproducción de contenidos multimedia en las reuniones", "párrs. 3-13, 31-32, 41-52 y apéndice A"],
  ["S-179", "Sistemas de videoconferencia para las reuniones", "párrs. 2, 4-5, 7-13 y 18"],
  ["S-261-S 3/22", "Instrucciones de audio y video para reuniones híbridas", "párrs. 1-22"],
  ["S-287-S 7/24", "Pautas de ciberseguridad para Salones del Reino", "párrs. 1-19"],
];

function Checklist({ title, items, storageKey }: { title: string; items: Check[]; storageKey: string }) {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  useEffect(() => {
    try { setChecked(JSON.parse(localStorage.getItem(storageKey) || "{}")); } catch { /* empty */ }
  }, [storageKey]);
  const toggle = (id: string) => {
    const next = { ...checked, [id]: !checked[id] };
    setChecked(next); localStorage.setItem(storageKey, JSON.stringify(next));
  };
  const done = items.filter((x) => checked[x.id]).length;
  return <div className="check-card">
    <div className="check-head"><div><span className="eyebrow">Lista práctica</span><h3>{title}</h3></div><strong>{done}/{items.length}</strong></div>
    <div className="progress"><i style={{ width: `${(done / items.length) * 100}%` }} /></div>
    <div className="checks">{items.map((item) => <label key={item.id} className={checked[item.id] ? "done" : ""}>
      <input type="checkbox" checked={!!checked[item.id]} onChange={() => toggle(item.id)} />
      <span className="box">✓</span><span><b>{item.label}</b>{item.detail && <small>{item.detail}</small>}</span>
    </label>)}</div>
    <button className="reset" onClick={() => { setChecked({}); localStorage.removeItem(storageKey); }}>Reiniciar lista</button>
  </div>;
}

export default function Home() {
  const [query, setQuery] = useState("");
  const [menu, setMenu] = useState(false);
  const troubleshooting = useMemo(() => [
    ["No se oye un micrófono", "Compruebe que corresponde al canal correcto; suba lentamente su volumen; revise cable o batería; pruebe otro cable antes de mover la ecualización."],
    ["Zoom no oye el Salón", "En Zoom → Audio, seleccione como micrófono la entrada que viene de la mezcladora. Compruebe la conexión de salida de la planta hacia la computadora."],
    ["El Salón no oye Zoom", "Seleccione en Windows y Zoom la salida conectada a la SZ-6200U. Reproduzca una prueba y suba con cuidado el canal asignado a la computadora."],
    ["Se produce un silbido o acople", "Baje inmediatamente el canal que lo causa. Mantenga los micrófonos detrás de los parlantes y nunca apuntando hacia ellos. No conecte el audio de otro dispositivo dentro del auditorio."],
    ["El video se traba", "Detenga la reproducción; confirme que el archivo fue descargado. Use Ethernet para Zoom y reduzca otros dispositivos en el wifi si el ancho de banda es bajo."],
    ["La imagen sale en la pantalla equivocada", "Windows: Extender estas pantallas y monitor de control como principal. JW Library: activar “Reproducir el video en otra pantalla”."],
    ["Se cerró la ventana de video de JW Library", "Desactive y vuelva a activar “Reproducir el video en otra pantalla”. No cierre JW Library por error."],
    ["Zoom tiene eco", "Solo la computadora del sistema debe conectarse con audio dentro del Salón. Los demás dispositivos deben usar “No conectar al audio”."],
  ].filter(x => !query || (x[0] + x[1]).toLowerCase().includes(query.toLowerCase())), [query]);

  return <main>
    <header>
      <a className="brand" href="#inicio"><span>CP</span><div><b>Costanera Paquita</b><small>Guía de audio, video y Zoom</small></div></a>
      <button className="menu" onClick={() => setMenu(!menu)} aria-label="Abrir navegación">☰</button>
      <nav className={menu ? "open" : ""}>{[["#inicio","Inicio"],["#mezcladora","Mezcladora"],["#reunion","Reunión"],["#zoom","Zoom"],["#problemas","Problemas"],["#seguridad","Seguridad"]].map(x=><a key={x[0]} href={x[0]} onClick={()=>setMenu(false)}>{x[1]}</a>)}</nav>
    </header>

    <section className="hero" id="inicio">
      <div className="hero-copy"><span className="pill">GUÍA LOCAL · 40 PUBLICADORES</span><h1>Que el equipo ayude<br/><em>sin llamar la atención.</em></h1><p>Una referencia sencilla para encender, operar y cuidar el sistema de la congregación. No es un curso: úsala para aprender y recordar.</p><div className="hero-actions"><a className="primary" href="#reunion">Preparar una reunión</a><a className="secondary" href="#problemas">Resolver un problema</a></div></div>
      <div className="quick"><div className="quick-top"><span>Mapa rápido</span><b>SZ-6200U</b></div><div className="channel c4"><strong>04</strong><span><b>Presidente</b><small>Atril principal</small></span></div><div className="channel c5"><strong>05</strong><span><b>Lector</b><small>Atril del lector</small></span></div><div className="channel c6"><strong>06</strong><span><b>Comentarios</b><small>Receptor inalámbrico</small></span></div><p>Cuatro parlantes altos · dirigidos hacia el auditorio</p></div>
    </section>

    <section className="section" id="mezcladora"><div className="section-title"><span className="num">01</span><div><span className="eyebrow">Configuración local</span><h2>La mezcladora, sin misterio</h2><p>Una base estable evita que cada encargado “empiece de cero”.</p></div></div>
      <div className="mixer-grid"><div className="photo"><img src="/mezcladora-sz6200u.png" alt="Mezcladora SZ-6200U de la congregación con los canales 4, 5 y 6 conectados"/><span className="tag t4">4 · Presidente</span><span className="tag t5">5 · Lector</span><span className="tag t6">6 · Inalámbrico</span></div>
      <div className="rule-card"><span className="status">AJUSTE BASE RECOMENDADO</span><h3>No copiar la foto exactamente</h3><p>La foto confirma las conexiones, pero muestra el ecualizador gráfico y algunos controles fuera de una posición neutra. Sin una medición acústica, el punto de partida más claro es:</p><ul><li><b>Treble y Bass de canales 4–6:</b> al centro (12 en punto).</li><li><b>Reverb de canales 4–6:</b> mínimo, totalmente a la izquierda.</li><li><b>Ecualizador gráfico:</b> todos los deslizadores en 0.</li><li><b>EFF VOL, EFF ECHO y DELAY:</b> mínimo.</li><li><b>Volúmenes de zona:</b> déjelos en una posición marcada que cubra parejo el auditorio.</li></ul><div className="callout"><b>Durante la reunión</b><span>Ajuste primero solo el volumen del canal 4, 5 o 6. Si todo el auditorio está alto o bajo, haga un cambio pequeño al volumen general/de zona. No cambie tonos o efectos.</span></div><small className="source">Criterio técnico local aplicado a S-261, párrs. 10-13. Los valores exactos deben confirmarse escuchando desde el auditorio; si un técnico calibró el ecualizador, conserve esa calibración.</small></div></div>
      <div className="safe-line"><b>Regla de oro</b><span>Antes de conectar, desconectar o apagar: baje los canales. Para subir volumen: poco a poco y escuchando desde el centro del auditorio.</span></div>
    </section>

    <section className="section warm" id="reunion"><div className="section-title"><span className="num">02</span><div><span className="eyebrow">Paso a paso</span><h2>Antes y después de cada reunión</h2><p>Marca cada punto. La lista queda guardada en esta computadora.</p></div></div><div className="two"><Checklist title="Antes de la reunión" items={before} storageKey="costanera-before"/><Checklist title="Después de la reunión" items={after} storageKey="costanera-after"/></div><p className="source centered">Fuentes: S-261-S 3/22, párrs. 1, 13-17 y 22 · S-144-S 3/24, apéndice A · S-287-S 7/24, párrs. 11-12.</p></section>

    <section className="section" id="zoom"><div className="section-title"><span className="num">03</span><div><span className="eyebrow">Reunión híbrida</span><h2>Zoom: configuración que debe quedarse fija</h2></div></div><div className="settings"><div><span>General</span><h3>Dos monitores</h3><p>Activar “Utilizar dos monitores” y “Mostrar siempre la barra de herramientas”.</p></div><div><span>Audio</span><h3>Dispositivos correctos</h3><p>Elegir la entrada y salida conectadas a la mezcladora. Volumen automático y supresión de ruido en Automático.</p></div><div><span>Video</span><h3>Solo la plataforma</h3><p>Una toma amplia. No mostrar el auditorio a quienes están conectados.</p></div><div><span>Compartir</span><h3>Video con sonido</h3><p>Al reproducir multimedia: “Compartir sonido” y “Optimizar para clip de video”.</p></div></div>
      <div className="timeline"><article><b>25 min antes</b><p>Probar a quienes tengan asignaciones por Zoom.</p></article><article><b>1 min antes</b><p>Silenciar a todos e impedir que reactiven su micrófono.</p></article><article><b>Durante</b><p>Asignaciones: audio y video. Comentarios: solo audio, sin mostrar imagen.</p></article><article><b>Al terminar</b><p>Apagar la cámara del Salón y mantener la sesión hasta la hora acordada.</p></article></div><p className="source centered">Fuente: S-261-S 3/22, párrs. 6-9 y 14-22 · S-179, párrs. 7-13 y 18.</p>
    </section>

    <section className="section dark" id="problemas"><div className="section-title"><span className="num">04</span><div><span className="eyebrow">Diagnóstico rápido</span><h2>¿Qué está fallando?</h2><p>Busca por una palabra: audio, Zoom, video, eco…</p></div></div><input className="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Buscar un problema" aria-label="Buscar un problema"/><div className="trouble">{troubleshooting.map((x,i)=><details key={i}><summary>{x[0]}<span>+</span></summary><p>{x[1]}</p></details>)}</div>{!troubleshooting.length&&<p>No hay coincidencias. Prueba con otra palabra.</p>}<p className="source">Fuentes: S-261-S 3/22, párrs. 4, 7, 10-11 y 16-18 · S-144-S 3/24, párrs. 4-8, 11-13 y 31-32.</p></section>

    <section className="section" id="seguridad"><div className="section-title"><span className="num">05</span><div><span className="eyebrow">Cuidado del sistema</span><h2>Seguridad que sí nos aplica</h2></div></div><div className="security-grid"><article><b>01</b><h3>Cuentas separadas</h3><p>La computadora, el wifi y Zoom deben usar contraseñas distintas, largas y no guardadas en el navegador.</p></article><article><b>02</b><h3>Acceso limitado</h3><p>No publicar el enlace ni los datos de conexión. Usar contraseña, sala de espera y anfitriones autorizados.</p></article><article><b>03</b><h3>Todo actualizado</h3><p>Windows, JW Library, Zoom, antivirus y cortafuegos. Programar actualizaciones fuera de las reuniones.</p></article><article><b>04</b><h3>USB con cuidado</h3><p>Evitar memorias externas. No conectar dispositivos de procedencia desconocida.</p></article><article><b>05</b><h3>Internet con propósito</h3><p>Usar la computadora y la conexión para actividades de la congregación; no abrir enlaces o adjuntos dudosos.</p></article><article><b>06</b><h3>Ethernet primero</h3><p>Conectar la computadora al router por cable. Si la red es lenta, reducir dispositivos conectados al wifi.</p></article></div><p className="source centered">Fuentes: S-287-S 7/24, párrs. 1-19 · S-179, párrs. 4-5 y 11-12 · S-261-S 3/22, párr. 7.</p></section>

    <section className="section media"><div className="section-title"><span className="num">06</span><div><span className="eyebrow">JW Library</span><h2>Contenido multimedia listo, no improvisado</h2></div></div><div className="media-flow"><div><b>1</b><h3>Descargar</h3><p>Todos los videos, imágenes, grabaciones y canciones antes de la reunión. Para auditorio presencial, normalmente 720p.</p></div><i>→</i><div><b>2</b><h3>Organizar</h3><p>Prepare la lista de reproducción y confirme la acción final de cada elemento.</p></div><i>→</i><div><b>3</b><h3>Probar</h3><p>Abra cada imagen y reproduzca unos segundos de cada video, incluido el sonido.</p></div><i>→</i><div><b>4</b><h3>Compartir</h3><p>En Zoom comparta la ventana correcta, el sonido y optimice para video.</p></div></div><div className="shortcuts"><span>Atajos</span><kbd>Espacio</kbd> Reproducir/pausar <kbd>←</kbd> −5 s <kbd>→</kbd> +15 s <kbd>Esc</kbd> Salir</div><p className="source centered">Fuente: S-144-S 3/24, párrs. 7-13, 31-32, 34-52 y apéndice A · S-261-S 3/22, párr. 18.</p></section>

    <footer><div className="brand light"><span>CP</span><div><b>Costanera Paquita</b><small>Referencia local de audio y video</small></div></div><div className="source-list">{sources.map(x=><p key={x[0]}><b>{x[0]}</b> · {x[1]} <span>{x[2]}</span></p>)}</div><p className="fine">Guía de consulta basada en las pautas suministradas. No sustituye las instrucciones vigentes ni las decisiones del cuerpo de ancianos. Revisión: julio de 2026.</p></footer>
  </main>;
}
