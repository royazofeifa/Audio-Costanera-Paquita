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
      <nav className={menu ? "open" : ""}>{[["#inicio","Inicio"],["#mezcladora","Mezcladora"],["#reunion","Rutina"],["#zoom","Zoom"],["#funciones","Funciones"],["#problemas","Problemas"],["#fuentes","Fuentes"]].map(x=><a key={x[0]} href={x[0]} onClick={()=>setMenu(false)}>{x[1]}</a>)}</nav>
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

    <section className="section warm" id="funciones"><div className="section-title"><span className="num">04</span><div><span className="eyebrow">Quién hace qué</span><h2>Funciones en una reunión híbrida</h2><p>Repartir el trabajo reduce errores y distracciones.</p></div></div><div className="role-grid">
      <article><span>Audio</span><h3>Encargado de audio</h3><ul><li>Maneja la SZ-6200U.</li><li>Prueba los micrófonos y cables.</li><li>Revisa la batería del inalámbrico.</li><li>Coordina con plataforma qué micrófono se usará.</li><li>Desinfecta micrófonos y superficies.</li></ul><small>S-261-S 3/22, párr. 13.</small></article>
      <article><span>Video</span><h3>Encargado de video</h3><ul><li>Prepara Zoom, JW Library y los archivos.</li><li>Prueba a quienes tengan asignaciones remotas.</li><li>Controla lo que ven el Salón y Zoom.</li><li>Da audio —sin imagen— a comentarios remotos.</li><li>Impide que los participantes reactiven su micrófono.</li></ul><small>S-261-S 3/22, párrs. 14 y 16-21.</small></article>
      <article><span>Zoom</span><h3>Acomodador</h3><ul><li>Vigila continuamente la calidad.</li><li>Avisa enseguida si detecta un problema.</li><li>Ayuda a quien siga silenciado.</li><li>Gestiona sala de espera, admisión y grupos.</li><li>Puede hacerlo desde casa o desde el Salón.</li></ul><small>S-179, párrs. 13-14 y 18 · S-261-S, párr. 15.</small></article>
    </div><div className="note-wide"><b>Aplicación para Costanera Paquita</b><p>Si una sola persona atiende audio y video, el acomodador de Zoom debe seguir vigilando desde otro dispositivo o ubicación. Siempre que sea posible, la pauta recomienda dos encargados en la mesa.</p><small>S-261-S 3/22, párrs. 12 y 15.</small></div></section>

    <section className="section" id="participantes"><div className="section-title"><span className="num">05</span><div><span className="eyebrow">Lo que ve y oye el auditorio</span><h2>Participantes y cámara</h2></div></div><div className="decision-grid">
      <article><b>Asignación por Zoom</b><h3>Mostrar + escuchar</h3><p>Normalmente debe tener la cámara encendida. Active su sonido, muéstrela y destáquela si dirige una parte con participación.</p><small>S-261-S, párrs. 19-20.</small></article>
      <article><b>Comentario por Zoom</b><h3>Escuchar, no mostrar</h3><p>Active su sonido cuando se le conceda el comentario, pero no muestre su imagen en las pantallas.</p><small>S-261-S, párr. 21.</small></article>
      <article><b>Demostración o entrevista</b><h3>Una misma modalidad</h3><p>Todos en el Salón o todos por videoconferencia. Deje que Zoom destaque automáticamente a quien habla.</p><small>S-261-S, párrs. 19-20.</small></article>
      <article><b>Cámara del Salón</b><h3>Solo plataforma</h3><p>Use una toma amplia de la plataforma. No transmita el auditorio. Enciéndala poco antes y apáguela al terminar.</p><small>S-261-S, párrs. 8, 16.5 y 22.</small></article>
      <article><b>Antes y después</b><h3>No proyectar Zoom</h3><p>No muestre en las pantallas del Salón a quienes estén conectados por Zoom antes o después.</p><small>S-261-S, párr. 9.</small></article>
      <article><b>Dispositivo en plataforma</b><h3>Sin conectar audio</h3><p>Si se usa para ver manos levantadas, debe estar silenciado y unido a Zoom sin conectar el audio.</p><small>S-261-S, párrs. 10-11.</small></article>
    </div></section>

    <section className="section computer"><div className="section-title"><span className="num">06</span><div><span className="eyebrow">Uso diario</span><h2>La computadora, paso a paso</h2></div></div><div className="manual-grid">
      <article><span>Encender</span><ol><li>Revise las conexiones de mezcladora, monitor, cámara e internet.</li><li>Encienda la mezcladora con los canales bajos.</li><li>Pulse una sola vez el botón de la computadora.</li><li>Espere a que Windows termine de cargar.</li><li>Abra JW Library y Zoom.</li></ol><small>Procedimiento local basado en S-261-S, párrs. 3-6 y 16.</small></article>
      <article><span>Apagar</span><ol><li>Finalice Zoom y apague la cámara.</li><li>Cierre todos los programas.</li><li>Instale actualizaciones después de la reunión.</li><li>Inicio → Encendido → Apagar; espere a que termine.</li><li>Baje canales 4–6 y apague la mezcladora.</li></ol><small>S-261-S, párr. 22 · S-287-S, párrs. 11-12.</small></article>
      <article><span>Actualizar</span><ol><li>Windows: Configuración → Windows Update.</li><li>Microsoft Store: Biblioteca → Obtener actualizaciones.</li><li>Zoom: perfil → Buscar actualizaciones.</li><li>Reinicie si se solicita y compruebe que abra bien.</li><li>Hágalo después de la reunión, no poco antes.</li></ol><small>S-287-S, párr. 11; menús aplicados a Windows.</small></article>
    </div><div className="warning"><b>Si Windows está actualizando</b><p>No desconecte la corriente ni fuerce el apagado. Si falta poco para una reunión, use el respaldo acordado y avise al responsable.</p></div></section>

    <section className="section dark" id="problemas"><div className="section-title"><span className="num">07</span><div><span className="eyebrow">Diagnóstico rápido</span><h2>¿Qué está fallando?</h2><p>Busca por una palabra: audio, Zoom, video, eco…</p></div></div><input className="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Buscar un problema" aria-label="Buscar un problema"/><div className="trouble">{troubleshooting.map((x,i)=><details key={i}><summary>{x[0]}<span>+</span></summary><p>{x[1]}</p></details>)}</div>{!troubleshooting.length&&<p>No hay coincidencias. Prueba con otra palabra.</p>}<p className="source">Fuentes: S-261-S 3/22, párrs. 4, 7, 10-11 y 16-18 · S-144-S 3/24, párrs. 4-8, 11-13 y 31-32.</p></section>

    <section className="section" id="seguridad"><div className="section-title"><span className="num">08</span><div><span className="eyebrow">Cuidado del sistema</span><h2>Seguridad que sí nos aplica</h2></div></div><div className="security-grid">
      <article><b>01</b><h3>Cuentas separadas</h3><p>Computadora, wifi y Zoom deben usar contraseñas distintas, largas y no guardadas en el navegador.</p><small>S-287-S, párrs. 2-5.</small></article>
      <article><b>02</b><h3>Acceso limitado</h3><p>No publicar el enlace. Usar contraseña, sala de espera y anfitriones autorizados.</p><small>S-179, párrs. 4-5 y 11-12.</small></article>
      <article><b>03</b><h3>Todo actualizado</h3><p>Windows, JW Library, Zoom, antivirus y cortafuegos; siempre fuera del horario de reunión.</p><small>S-287-S, párrs. 11-12.</small></article>
      <article><b>04</b><h3>USB con cuidado</h3><p>Evitar memorias externas y nunca conectar dispositivos de procedencia desconocida.</p><small>S-287-S, párr. 13.</small></article>
      <article><b>05</b><h3>Internet con propósito</h3><p>Usar el equipo para la congregación; no abrir enlaces o adjuntos dudosos.</p><small>S-287-S, párrs. 14-15.</small></article>
      <article><b>06</b><h3>Ethernet primero</h3><p>Conectar la computadora por cable y reducir otros dispositivos si la red está lenta.</p><small>S-261-S, párr. 7.</small></article>
      <article><b>07</b><h3>Cortafuegos activo</h3><p>Mantener activos los cortafuegos de Windows y el router; desactivar el hotspot.</p><small>S-287-S, párrs. 17-19.</small></article>
      <article><b>08</b><h3>Cambios de acceso</h3><p>Cambiar contraseñas si alguien que ya no está autorizado tuvo acceso o hay una sospecha.</p><small>S-287-S, párrs. 1-3.</small></article>
      <article><b>09</b><h3>Datos confidenciales</h3><p>El usuario y la contraseña de Zoom solo se comparten con los autorizados.</p><small>S-179, párrs. 11-12.</small></article>
    </div></section>

    <section className="section media"><div className="section-title"><span className="num">09</span><div><span className="eyebrow">JW Library</span><h2>Contenido multimedia listo, no improvisado</h2></div></div><div className="media-flow"><div><b>1</b><h3>Descargar</h3><p>Videos, imágenes, grabaciones y canciones antes de la reunión. Para el auditorio, normalmente 720p.</p><small>S-144-S, párrs. 11-23.</small></div><i>→</i><div><b>2</b><h3>Organizar</h3><p>Prepare la lista y confirme la acción final de cada elemento.</p><small>S-144-S, párrs. 34-51.</small></div><i>→</i><div><b>3</b><h3>Probar</h3><p>Abra cada imagen y reproduzca unos segundos de cada video.</p><small>S-144-S, párrs. 40, 50 y apéndice A.</small></div><i>→</i><div><b>4</b><h3>Compartir</h3><p>En Zoom comparta la ventana, el sonido y optimice para video.</p><small>S-261-S, párr. 18.</small></div></div>
      <div className="media-detail"><article><h3>Pantallas</h3><p>Use “Extender estas pantallas”, monitor de control como principal y fondo negro sin iconos para el auditorio.</p><small>S-144-S, párrs. 3-6.</small></article><article><h3>JW Library</h3><p>Active “Reproducir el video en otra pantalla”. Si desaparece la salida, desactive y reactive esa opción.</p><small>S-144-S, párrs. 7-10.</small></article><article><h3>Música</h3><p>Antes y después use las versiones de audio de las canciones en modo aleatorio para mantener visible el texto del año.</p><small>S-144-S, párrs. 18-20 y 41-42.</small></article><article><h3>Acción final</h3><p>“Stop” vuelve a la lista; “Pausa” deja el último fotograma; “Continuar” pasa al siguiente; “Repetir” crea un bucle.</p><small>S-144-S, párrs. 48-51.</small></article></div>
      <div className="shortcuts"><span>Atajos</span><kbd>Espacio</kbd> Reproducir/pausar <kbd>←</kbd> −5 s <kbd>→</kbd> +15 s <kbd>Esc</kbd> Salir <kbd>Ctrl + ↑/↓</kbd> Velocidad</div></section>

    <section className="section policy" id="fuentes"><div className="section-title"><span className="num">10</span><div><span className="eyebrow">Trazabilidad</span><h2>Qué se tomó de cada pauta</h2><p>Abre cada documento para ver qué partes se aplicaron.</p></div></div><div className="policy-list">
      <details open><summary>S-144-S 3/24 · Contenidos multimedia <span>+</span></summary><div><p><b>3-10:</b> pantallas, fondo negro y JW Library.</p><p><b>11-32:</b> descargas, calidad, audio, imágenes y video.</p><p><b>34-51:</b> listas, música y acciones finales.</p><p><b>52 y apéndice A:</b> atajos y comprobación.</p></div></details>
      <details><summary>S-179 · Videoconferencia <span>+</span></summary><div><p><b>2-3:</b> responsable técnico e interrupciones.</p><p><b>4-5:</b> invitaciones y datos de conexión.</p><p><b>7-10:</b> cámara, participación, canciones y presidente.</p><p><b>11-14 y 18:</b> seguridad, encargados y verificación.</p></div></details>
      <details><summary>S-261-S 3/22 · Reuniones híbridas <span>+</span></summary><div><p><b>3-7:</b> mezcladora, Windows, Zoom e internet.</p><p><b>8-11:</b> cámara, pantallas y acople.</p><p><b>12-15:</b> audio, video y acomodador.</p><p><b>16-22:</b> antes, durante y después.</p></div></details>
      <details><summary>S-287-S 7/24 · Ciberseguridad <span>+</span></summary><div><p><b>1-5:</b> acceso, cuentas y contraseñas.</p><p><b>11-13:</b> actualizaciones, protección y USB.</p><p><b>14-15:</b> wifi, navegación y correo.</p><p><b>16-19:</b> acceso remoto, hotspot y cortafuegos.</p></div></details>
    </div></section>

    <footer><div className="brand light"><span>CP</span><div><b>Costanera Paquita</b><small>Referencia local de audio y video</small></div></div><div className="source-list">{sources.map(x=><p key={x[0]}><b>{x[0]}</b> · {x[1]} <span>{x[2]}</span></p>)}</div><p className="fine">Guía de consulta basada en las pautas suministradas. No sustituye las instrucciones vigentes ni las decisiones del cuerpo de ancianos. Revisión: julio de 2026.</p></footer>
  </main>;
}
