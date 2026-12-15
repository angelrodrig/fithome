// ==========================================
// FitHome & TableTennis - Motor de la Aplicación
// ==========================================

// --- Catálogo de Ejercicios y Esquemáticas Vectoriales SVG ---
const EXERCISES_DB = {
  def_pushup: {
    id: "def_pushup",
    name: "Flexiones con Déficit (Libros)",
    muscles: "Pectoral mayor, Tríceps, Deltoides ant.",
    equipment: "2 Libros gruesos / Tacos",
    cues: "Baja el pecho por debajo de las manos. 3s de bajada + 1s parada en fondo. RIR 1-2.",
    svg: `<svg viewBox="0 0 300 160" class="schematic-svg" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="skin" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#0284c7"/></linearGradient>
        <linearGradient id="muscle" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#10b981"/><stop offset="100%" stop-color="#059669"/></linearGradient>
      </defs>
      <!-- Suelo -->
      <line x1="10" y1="140" x2="290" y2="140" stroke="#334155" stroke-width="3" stroke-dasharray="4"/>
      <!-- Libros déficit -->
      <rect x="55" y="122" width="45" height="18" fill="#e2e8f0" rx="3" stroke="#94a3b8" stroke-width="2"/>
      <text x="77" y="134" font-size="8" fill="#0f172a" text-anchor="middle" font-weight="bold">LIBROS</text>
      <!-- Pies en suelo -->
      <circle cx="255" cy="136" r="6" fill="#f8fafc"/>
      <!-- Piernas y torso formando tabla recta -->
      <line x1="250" y1="135" x2="170" y2="95" stroke="#f8fafc" stroke-width="7" stroke-linecap="round"/>
      <line x1="170" y1="95" x2="90" y2="90" stroke="url(#muscle)" stroke-width="11" stroke-linecap="round"/>
      <!-- Cabeza alineada -->
      <circle cx="65" cy="88" r="10" fill="#f8fafc"/>
      <!-- Pecho bajando con déficit (flecha abajo) -->
      <path d="M 85 96 L 85 118" stroke="#10b981" stroke-width="3" fill="none" marker-end="url(#arrow)"/>
      <!-- Brazos flexionados en ángulo 90 -->
      <polyline points="90,92 110,110 75,122" fill="none" stroke="#38bdf8" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Indicador tensión pecho profundo -->
      <circle cx="88" cy="98" r="4" fill="#ef4444"/>
      <text x="96" y="70" font-size="9" fill="#10b981" font-weight="bold">Máximo estiramiento pectoral</text>
    </svg>`
  },

  bulgarian_squat: {
    id: "bulgarian_squat",
    name: "Sentadilla Búlgara",
    muscles: "Cuádriceps, Glúteo mayor, Estabilidad",
    equipment: "Silla, Sofá o Banco casero",
    cues: "Baja la rodilla trasera hacia el suelo sin chocar. Torso levemente inclinado para reclutar glúteo.",
    svg: `<svg viewBox="0 0 300 160" class="schematic-svg" xmlns="http://www.w3.org/2000/svg">
      <!-- Suelo -->
      <line x1="10" y1="145" x2="290" y2="145" stroke="#334155" stroke-width="3"/>
      <!-- Silla detrás -->
      <rect x="220" y="80" width="50" height="10" fill="#475569" rx="2"/>
      <line x1="225" y1="90" x2="225" y2="145" stroke="#64748b" stroke-width="4"/>
      <line x1="265" y1="90" x2="265" y2="145" stroke="#64748b" stroke-width="4"/>
      <text x="245" y="72" font-size="8" fill="#94a3b8" text-anchor="middle">SILLA / SOFÁ</text>
      <!-- Pierna trasera apoyada -->
      <polyline points="230,80 185,95 150,65" fill="none" stroke="#64748b" stroke-width="5" stroke-linecap="round"/>
      <!-- Pierna delantera trabajando (Ángulo 90) -->
      <polyline points="100,145 95,95 145,65" fill="none" stroke="#10b981" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Torso y cabeza -->
      <line x1="145" y1="65" x2="135" y2="25" stroke="#f8fafc" stroke-width="8" stroke-linecap="round"/>
      <circle cx="132" cy="14" r="10" fill="#f8fafc"/>
      <!-- Flecha de descenso lento -->
      <line x1="115" y1="40" x2="115" y2="70" stroke="#06b6d4" stroke-width="3" stroke-linecap="round"/>
      <!-- Músculos activados marcados -->
      <circle cx="120" cy="80" r="5" fill="#10b981"/>
      <circle cx="140" cy="65" r="5" fill="#f97316"/>
      <text x="60" y="60" font-size="9" fill="#10b981" font-weight="bold">Rodilla 90° - Glúteo activo</text>
    </svg>`
  },

  table_row: {
    id: "table_row",
    name: "Remo Invertido Bajo Mesa",
    muscles: "Dorsal ancho, Romboide, Bíceps, Core",
    equipment: "Mesa robusta de comedor",
    cues: "Sujeta firmemente el borde. Sube llevando el pecho a la madera sin arquear la zona lumbar.",
    svg: `<svg viewBox="0 0 300 160" class="schematic-svg" xmlns="http://www.w3.org/2000/svg">
      <!-- Suelo -->
      <line x1="10" y1="145" x2="290" y2="145" stroke="#334155" stroke-width="3"/>
      <!-- Mesa de comedor -->
      <rect x="60" y="35" width="180" height="14" fill="#64748b" rx="2"/>
      <rect x="70" y="49" width="12" height="96" fill="#475569"/>
      <rect x="218" y="49" width="12" height="96" fill="#475569"/>
      <text x="150" y="28" font-size="9" fill="#94a3b8" text-anchor="middle" font-weight="bold">TABLERO MESA ROBUSTA</text>
      <!-- Talones en el suelo -->
      <circle cx="230" cy="140" r="5" fill="#f8fafc"/>
      <!-- Cuerpo suspendido como una tabla -->
      <line x1="225" y1="138" x2="140" y2="90" stroke="#f8fafc" stroke-width="7" stroke-linecap="round"/>
      <line x1="140" y1="90" x2="110" y2="72" stroke="#10b981" stroke-width="9" stroke-linecap="round"/>
      <circle cx="95" cy="65" r="9" fill="#f8fafc"/>
      <!-- Brazos traccionando hacia la mesa -->
      <polyline points="118,78 128,49" fill="none" stroke="#38bdf8" stroke-width="6" stroke-linecap="round"/>
      <!-- Flecha tracción -->
      <line x1="130" y1="85" x2="130" y2="60" stroke="#10b981" stroke-width="3"/>
      <text x="145" y="80" font-size="9" fill="#10b981" font-weight="bold">Tirar con codos atrás</text>
    </svg>`
  },

  towel_curl: {
    id: "towel_curl",
    name: "Curl Femoral con Toalla en Suelo",
    muscles: "Isquiotibiales (Bíceps femoral), Glúteos",
    equipment: "Toalla sobre suelo liso (madera/baldosas)",
    cues: "Pelvis alta en todo momento. Extiende piernas deslizando y recoge flexionando rodillas.",
    svg: `<svg viewBox="0 0 300 160" class="schematic-svg" xmlns="http://www.w3.org/2000/svg">
      <!-- Suelo liso -->
      <line x1="10" y1="140" x2="290" y2="140" stroke="#38bdf8" stroke-width="3"/>
      <text x="150" y="154" font-size="8" fill="#38bdf8" text-anchor="middle">SUELO LISO DESLIZANTE</text>
      <!-- Cabeza y hombros apoyados -->
      <circle cx="50" cy="120" r="10" fill="#f8fafc"/>
      <line x1="55" y1="130" x2="110" y2="100" stroke="#f8fafc" stroke-width="8" stroke-linecap="round"/>
      <!-- Pelvis elevada en puente -->
      <circle cx="112" cy="98" r="6" fill="#f97316"/>
      <!-- Rodillas y piernas flexionadas -->
      <line x1="112" y1="98" x2="170" y2="85" stroke="#10b981" stroke-width="8" stroke-linecap="round"/>
      <line x1="170" y1="85" x2="200" y2="132" stroke="#10b981" stroke-width="8" stroke-linecap="round"/>
      <!-- Toalla bajo los talones -->
      <rect x="185" y="132" width="40" height="8" fill="#e2e8f0" rx="3"/>
      <!-- Flechas de ida y vuelta deslizante -->
      <path d="M 170 120 L 230 120" stroke="#10b981" stroke-width="2" stroke-dasharray="3"/>
      <text x="180" y="70" font-size="9" fill="#10b981" font-weight="bold">Contracción Isquios</text>
      <text x="60" y="90" font-size="8" fill="#f97316">Cadera arriba</text>
    </svg>`
  },

  plank: {
    id: "plank",
    name: "Plancha Abdominal Activa (Hollow)",
    muscles: "Transverso abdominal, Recto, Serrato",
    equipment: "Esterilla o alfombra",
    cues: "Empuja el suelo con los codos separando escápulas. Aprieta glúteos fuertemente (retroversión).",
    svg: `<svg viewBox="0 0 300 160" class="schematic-svg" xmlns="http://www.w3.org/2000/svg">
      <line x1="10" y1="135" x2="290" y2="135" stroke="#334155" stroke-width="3"/>
      <!-- Pies juntos apoyados -->
      <circle cx="240" cy="125" r="5" fill="#f8fafc"/>
      <!-- Cuerpo recto tensión máxima -->
      <line x1="235" y1="125" x2="160" y2="105" stroke="#f8fafc" stroke-width="8" stroke-linecap="round"/>
      <line x1="160" y1="105" x2="90" y2="95" stroke="#10b981" stroke-width="10" stroke-linecap="round"/>
      <!-- Cabeza alineada -->
      <circle cx="68" cy="95" r="9" fill="#f8fafc"/>
      <!-- Codos y antebrazo en suelo -->
      <polyline points="90,95 90,130 65,130" fill="none" stroke="#38bdf8" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Tensión glúteo y core -->
      <circle cx="160" cy="105" r="6" fill="#f97316"/>
      <circle cx="125" cy="100" r="6" fill="#10b981"/>
      <text x="100" y="75" font-size="9" fill="#10b981" font-weight="bold">Core bloqueado de piedra</text>
    </svg>`
  },

  backpack_row: {
    id: "backpack_row",
    name: "Remo Unilateral con Mochila Cargada",
    muscles: "Dorsal, Espalda media, Deltoides posterior",
    equipment: "Mochila con libros/botellas + Silla",
    cues: "Mano y rodilla opuestas en silla. Lleva el codo hacia el bolsillo sin rotar el torso.",
    svg: `<svg viewBox="0 0 300 160" class="schematic-svg" xmlns="http://www.w3.org/2000/svg">
      <line x1="10" y1="145" x2="290" y2="145" stroke="#334155" stroke-width="3"/>
      <!-- Silla de apoyo -->
      <rect x="40" y="80" width="40" height="8" fill="#475569" rx="2"/>
      <line x1="45" y1="88" x2="45" y2="145" stroke="#64748b" stroke-width="3"/>
      <line x1="75" y1="88" x2="75" y2="145" stroke="#64748b" stroke-width="3"/>
      <!-- Brazo de apoyo en silla -->
      <line x1="85" y1="58" x2="60" y2="80" stroke="#f8fafc" stroke-width="5" stroke-linecap="round"/>
      <!-- Torso plano horizontal -->
      <line x1="85" y1="58" x2="165" y2="60" stroke="#10b981" stroke-width="9" stroke-linecap="round"/>
      <circle cx="70" cy="52" r="9" fill="#f8fafc"/>
      <!-- Pierna en suelo -->
      <line x1="165" y1="60" x2="195" y2="145" stroke="#f8fafc" stroke-width="6" stroke-linecap="round"/>
      <!-- Brazo tirando de la mochila cargada -->
      <polyline points="120,60 135,42 135,78" fill="none" stroke="#38bdf8" stroke-width="5" stroke-linecap="round"/>
      <!-- Mochila cargada con libros -->
      <rect x="120" y="78" width="30" height="38" fill="#f97316" rx="4" stroke="#fdba74" stroke-width="1.5"/>
      <text x="135" y="100" font-size="7" fill="#fff" text-anchor="middle" font-weight="bold">MOCHILA</text>
      <!-- Flecha tracción -->
      <line x1="135" y1="78" x2="135" y2="45" stroke="#10b981" stroke-width="2.5"/>
      <text x="150" y="35" font-size="9" fill="#10b981" font-weight="bold">Codo hacia la cadera</text>
    </svg>`
  },

  assisted_pistol: {
    id: "assisted_pistol",
    name: "Pistol Squat Asistida a Silla",
    muscles: "Cuádriceps, Glúteo, Tobillo & Equilibrio",
    equipment: "Silla estable",
    cues: "Baja apoyado en 1 pierna lentamente (3 seg) hasta rozar la silla y sube fuerte.",
    svg: `<svg viewBox="0 0 300 160" class="schematic-svg" xmlns="http://www.w3.org/2000/svg">
      <line x1="10" y1="145" x2="290" y2="145" stroke="#334155" stroke-width="3"/>
      <!-- Silla de referencia -->
      <rect x="180" y="85" width="45" height="8" fill="#475569" rx="2"/>
      <line x1="185" y1="93" x2="185" y2="145" stroke="#64748b" stroke-width="3"/>
      <line x1="220" y1="93" x2="220" y2="145" stroke="#64748b" stroke-width="3"/>
      <!-- Pierna de apoyo a 90 grados -->
      <polyline points="135,145 135,100 180,90" fill="none" stroke="#10b981" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Pierna libre al aire hacia delante -->
      <line x1="180" y1="90" x2="90" y2="105" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>
      <!-- Torso erguido -->
      <line x1="180" y1="90" x2="175" y2="40" stroke="#f8fafc" stroke-width="8" stroke-linecap="round"/>
      <circle cx="172" cy="28" r="9" fill="#f8fafc"/>
      <!-- Brazos al frente para equilibrio -->
      <line x1="175" y1="48" x2="120" y2="52" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/>
      <text x="80" y="70" font-size="9" fill="#10b981" font-weight="bold">Control excéntrico 3 seg</text>
    </svg>`
  },

  decline_pushup: {
    id: "decline_pushup",
    name: "Flexiones Declinadas (Pies en Silla)",
    muscles: "Pectoral clavicular (alto), Deltoides, Tríceps",
    equipment: "Silla o Cama para elevar pies",
    cues: "Pies elevados. Mayor carga sobre hombros y pecho superior. Cuerpo recto sin descolgar cadera.",
    svg: `<svg viewBox="0 0 300 160" class="schematic-svg" xmlns="http://www.w3.org/2000/svg">
      <line x1="10" y1="145" x2="290" y2="145" stroke="#334155" stroke-width="3"/>
      <!-- Silla con pies -->
      <rect x="220" y="90" width="40" height="8" fill="#475569" rx="2"/>
      <line x1="225" y1="98" x2="225" y2="145" stroke="#64748b" stroke-width="3"/>
      <line x1="255" y1="98" x2="255" y2="145" stroke="#64748b" stroke-width="3"/>
      <!-- Pies elevados en silla -->
      <circle cx="230" cy="85" r="5" fill="#f8fafc"/>
      <!-- Cuerpo declinado hacia suelo -->
      <line x1="230" y1="85" x2="160" y2="95" stroke="#f8fafc" stroke-width="7" stroke-linecap="round"/>
      <line x1="160" y1="95" x2="100" y2="105" stroke="#10b981" stroke-width="9" stroke-linecap="round"/>
      <circle cx="80" cy="110" r="9" fill="#f8fafc"/>
      <!-- Manos en suelo -->
      <polyline points="100,105 115,125 90,145" fill="none" stroke="#38bdf8" stroke-width="5" stroke-linecap="round"/>
      <circle cx="95" cy="112" r="4" fill="#ef4444"/>
      <text x="75" y="80" font-size="9" fill="#10b981" font-weight="bold">Foco hombros y pecho alto</text>
    </svg>`
  },

  single_glute_bridge: {
    id: "single_glute_bridge",
    name: "Puente de Glúteo Unilateral (1 Pierna)",
    muscles: "Glúteo mayor, Isquiotibiales, Cadera",
    equipment: "Esterilla / Suelo",
    cues: "Una pierna estirada al aire. Empuja fuerte con el talón de apoyo y aprieta el glúteo 2s arriba.",
    svg: `<svg viewBox="0 0 300 160" class="schematic-svg" xmlns="http://www.w3.org/2000/svg">
      <line x1="10" y1="140" x2="290" y2="140" stroke="#334155" stroke-width="3"/>
      <!-- Espalda alta apoyada -->
      <circle cx="50" cy="125" r="9" fill="#f8fafc"/>
      <line x1="55" y1="130" x2="115" y2="95" stroke="#f8fafc" stroke-width="8" stroke-linecap="round"/>
      <!-- Pelvis arriba -->
      <circle cx="115" cy="95" r="6" fill="#f97316"/>
      <!-- Pierna apoyada flexionada 90° -->
      <polyline points="115,95 155,90 160,140" fill="none" stroke="#10b981" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Pierna libre estirada al aire -->
      <line x1="115" y1="95" x2="200" y2="55" stroke="#38bdf8" stroke-width="6" stroke-linecap="round"/>
      <!-- Indicador empuje glúteo -->
      <line x1="115" y1="115" x2="115" y2="85" stroke="#f97316" stroke-width="3"/>
      <text x="130" y="65" font-size="9" fill="#10b981" font-weight="bold">Parada 2 seg arriba</text>
    </svg>`
  },

  suitcase_carry: {
    id: "suitcase_carry",
    name: "Paseo Granjero Mochila (Anti-inclinación)",
    muscles: "Oblicuos, Cuadrado lumbar, Agarre",
    equipment: "Mochila cargada / Garrafa de agua",
    cues: "Camina erguido por el pasillo. La carga intentará inclinarte: resiste con el abdomen recto.",
    svg: `<svg viewBox="0 0 300 160" class="schematic-svg" xmlns="http://www.w3.org/2000/svg">
      <line x1="10" y1="145" x2="290" y2="145" stroke="#334155" stroke-width="3"/>
      <!-- Persona caminando erguida -->
      <circle cx="150" cy="30" r="10" fill="#f8fafc"/>
      <line x1="150" y1="40" x2="150" y2="95" stroke="#10b981" stroke-width="9" stroke-linecap="round"/>
      <!-- Piernas en zancada de paso -->
      <line x1="150" y1="95" x2="135" y2="145" stroke="#f8fafc" stroke-width="6" stroke-linecap="round"/>
      <line x1="150" y1="95" x2="165" y2="145" stroke="#f8fafc" stroke-width="6" stroke-linecap="round"/>
      <!-- Brazo derecho cargando mochila pesada -->
      <line x1="150" y1="55" x2="175" y2="90" stroke="#38bdf8" stroke-width="5" stroke-linecap="round"/>
      <rect x="165" y="90" width="22" height="30" fill="#f97316" rx="3"/>
      <text x="176" y="108" font-size="6" fill="#fff" text-anchor="middle" font-weight="bold">PESO</text>
      <!-- Línea vertical perfecta (anti lateral flexion) -->
      <line x1="125" y1="20" x2="125" y2="140" stroke="#10b981" stroke-width="2" stroke-dasharray="3"/>
      <text x="50" y="70" font-size="9" fill="#10b981" font-weight="bold">Torso 100% vertical</text>
    </svg>`
  },

  pike_pushup: {
    id: "pike_pushup",
    name: "Pike Push-ups (Flexiones en Pica)",
    muscles: "Deltoides (Hombros), Tríceps, Trapecio",
    equipment: "Suelo libre",
    cues: "Forma una V invertida con la cadera alta. Desciende la cabeza hacia delante formando un trípode.",
    svg: `<svg viewBox="0 0 300 160" class="schematic-svg" xmlns="http://www.w3.org/2000/svg">
      <line x1="10" y1="145" x2="290" y2="145" stroke="#334155" stroke-width="3"/>
      <!-- Pies en suelo -->
      <circle cx="210" cy="140" r="5" fill="#f8fafc"/>
      <!-- Piernas hacia la cadera en pico (V invertida) -->
      <line x1="210" y1="140" x2="150" y2="60" stroke="#f8fafc" stroke-width="7" stroke-linecap="round"/>
      <!-- Cadera alta en ápice -->
      <circle cx="150" cy="60" r="6" fill="#f97316"/>
      <!-- Torso inclinado verticalmente -->
      <line x1="150" y1="60" x2="105" y2="100" stroke="#10b981" stroke-width="9" stroke-linecap="round"/>
      <circle cx="95" cy="115" r="9" fill="#f8fafc"/>
      <!-- Brazos empujando verticalmente -->
      <polyline points="105,100 120,118 100,145" fill="none" stroke="#38bdf8" stroke-width="5" stroke-linecap="round"/>
      <!-- Flecha de empuje hacia arriba y atrás -->
      <line x1="95" y1="130" x2="135" y2="80" stroke="#10b981" stroke-width="2.5"/>
      <text x="145" y="45" font-size="9" fill="#10b981" font-weight="bold">Press Militar Casero</text>
    </svg>`
  },

  reverse_lunge: {
    id: "reverse_lunge",
    name: "Zancadas Inversas Controladas",
    muscles: "Glúteos, Cuádriceps, Isquiotibiales",
    equipment: "Suelo / Alfombra",
    cues: "Paso atrás amplio. La rodilla delantera se mantiene firme sin colapsar hacia dentro. Rodilla trasera casi toca suelo.",
    svg: `<svg viewBox="0 0 300 160" class="schematic-svg" xmlns="http://www.w3.org/2000/svg">
      <line x1="10" y1="145" x2="290" y2="145" stroke="#334155" stroke-width="3"/>
      <!-- Pierna delantera a 90° -->
      <polyline points="110,145 105,95 155,75" fill="none" stroke="#10b981" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Pierna trasera extendida hacia atrás rozando el suelo -->
      <polyline points="155,75 195,105 210,140" fill="none" stroke="#64748b" stroke-width="6" stroke-linecap="round"/>
      <!-- Torso erguido -->
      <line x1="155" y1="75" x2="150" y2="30" stroke="#f8fafc" stroke-width="8" stroke-linecap="round"/>
      <circle cx="148" cy="18" r="9" fill="#f8fafc"/>
      <text x="60" y="60" font-size="9" fill="#10b981" font-weight="bold">Amigable con rodillas</text>
    </svg>`
  },

  facepull_towel: {
    id: "facepull_towel",
    name: "Retracción Escapular Y-T-W / Manguito",
    muscles: "Manguito rotador, Romboides, Deltoides post.",
    equipment: "Toalla ligera o suelo",
    cues: "¡Vital para Tenis de Mesa! Compensa el hombro dominante. Tumbado boca abajo, despega codos y manos del suelo y aprieta escápulas 2s.",
    svg: `<svg viewBox="0 0 300 160" class="schematic-svg" xmlns="http://www.w3.org/2000/svg">
      <line x1="10" y1="135" x2="290" y2="135" stroke="#334155" stroke-width="3"/>
      <!-- Persona boca abajo -->
      <line x1="80" y1="130" x2="220" y2="130" stroke="#f8fafc" stroke-width="7" stroke-linecap="round"/>
      <circle cx="65" cy="125" r="9" fill="#f8fafc"/>
      <!-- Brazos elevados en W o Y con tensión de toalla -->
      <path d="M 60 90 Q 95 110 110 128" stroke="#10b981" stroke-width="6" fill="none" stroke-linecap="round"/>
      <line x1="50" y1="90" x2="70" y2="90" stroke="#38bdf8" stroke-width="5"/>
      <!-- Flechas de retracción hacia arriba -->
      <line x1="80" y1="110" x2="80" y2="85" stroke="#10b981" stroke-width="3"/>
      <text x="130" y="70" font-size="9" fill="#10b981" font-weight="bold">Protección Hombro Tenis de Mesa</text>
      <text x="130" y="85" font-size="8" fill="#38bdf8">2 seg parada escapular</text>
    </svg>`
  },

  russian_twist: {
    id: "russian_twist",
    name: "Giros Rusos Controlados (Anti-rebote)",
    muscles: "Oblicuos, Rotadores del tronco, Core",
    equipment: "Suelo / Mochila opcional",
    cues: "Transfiere potencia al golpe de derecha y revés. Gira el pecho, no solo los brazos. Movimiento lento sin inercias.",
    svg: `<svg viewBox="0 0 300 160" class="schematic-svg" xmlns="http://www.w3.org/2000/svg">
      <line x1="10" y1="140" x2="290" y2="140" stroke="#334155" stroke-width="3"/>
      <!-- Glúteos apoyados en V -->
      <circle cx="120" cy="130" r="6" fill="#f97316"/>
      <!-- Piernas flexionadas elevadas ligeramente -->
      <polyline points="120,130 160,110 190,125" fill="none" stroke="#f8fafc" stroke-width="6" stroke-linecap="round"/>
      <!-- Torso inclinado a 45 grados -->
      <line x1="120" y1="130" x2="80" y2="85" stroke="#10b981" stroke-width="9" stroke-linecap="round"/>
      <circle cx="70" cy="75" r="9" fill="#f8fafc"/>
      <!-- Brazos rotando en bloque -->
      <path d="M 65 95 Q 90 100 105 85" stroke="#38bdf8" stroke-width="5" fill="none"/>
      <!-- Flecha de rotación controlada -->
      <path d="M 60 70 A 20 20 0 0 1 100 70" stroke="#10b981" stroke-width="2.5" fill="none"/>
      <text x="140" y="65" font-size="9" fill="#10b981" font-weight="bold">Potencia Rotacional para Pala</text>
    </svg>`
  }
};

// --- Definición de Rutinas de Entrenamiento ---
const ROUTINES = {
  A: {
    name: "Sesión A - Empuje & Cadena Anterior",
    desc: "Énfasis en pectoral, tríceps, cuádriceps y core frontal.",
    exercises: [
      { id: "def_pushup", sets: 3, targetReps: "8-15", rir: "1-2" },
      { id: "bulgarian_squat", sets: 3, targetReps: "8-12/pierna", rir: "1-2" },
      { id: "table_row", sets: 3, targetReps: "8-12", rir: "1-2" },
      { id: "towel_curl", sets: 3, targetReps: "10-15", rir: "1-2" },
      { id: "plank", sets: 3, targetReps: "30-45s", rir: "Máx" }
    ]
  },
  B: {
    name: "Sesión B - Tracción & Cadena Posterior",
    desc: "Espalda con mochila, sentadilla unilateral y estabilidad de cadera.",
    exercises: [
      { id: "backpack_row", sets: 3, targetReps: "10-15/brazo", rir: "1-2" },
      { id: "assisted_pistol", sets: 3, targetReps: "8-10/pierna", rir: "1-2" },
      { id: "decline_pushup", sets: 3, targetReps: "8-12", rir: "1-2" },
      { id: "single_glute_bridge", sets: 3, targetReps: "12-15/pierna", rir: "1" },
      { id: "suitcase_carry", sets: 3, targetReps: "45s/lado", rir: "Máx" }
    ]
  },
  C: {
    name: "Sesión C - Transferencia & Prevención Tenis de Mesa",
    desc: "Deltoides, hombro sano, zancadas y potencia rotacional.",
    exercises: [
      { id: "pike_pushup", sets: 3, targetReps: "8-12", rir: "1-2" },
      { id: "reverse_lunge", sets: 3, targetReps: "10-12/pierna", rir: "1-2" },
      { id: "facepull_towel", sets: 3, targetReps: "12-15", rir: "1" },
      { id: "def_pushup", sets: 3, targetReps: "Al fallo técnico", rir: "0-1" },
      { id: "russian_twist", sets: 3, targetReps: "12-15/lado", rir: "1-2" }
    ]
  }
};

// --- Estado Global de la App ---
const STORAGE_KEY = "fithome_state_v3";
const TRANSIENT_KEYS = ["activeTab", "timerSeconds", "timerInterval", "timerRunning", "elapsedInterval"];

function todayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

// Clave de la semana actual (lunes) para reiniciar el calendario cada semana
function weekKey(date = new Date()) {
  const d = new Date(date);
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// 3 sesiones de fuerza + 4 días de tenis de mesa.
// Fuerza A/B en días alternos con tenis; el sábado, fuerza C por la mañana y tenis ≥6 h después.
const DEFAULT_WEEK = [
  { day: "Lun", type: "tenis", label: "Tenis de mesa" },
  { day: "Mar", type: "fuerza", label: "Fuerza A · Empuje + pierna", routine: "A" },
  { day: "Mié", type: "tenis", label: "Tenis de mesa" },
  { day: "Jue", type: "fuerza", label: "Fuerza B · Tracción + posterior", routine: "B" },
  { day: "Vie", type: "tenis", label: "Tenis de mesa" },
  { day: "Sáb", type: "fuerza", label: "Fuerza C · Hombro + core", routine: "C", sub: "Por la mañana" },
  { day: "Sáb", type: "tenis", label: "Tenis de mesa", sub: "Por la tarde (≥6 h después)" },
  { day: "Dom", type: "descanso", label: "Descanso activo" }
];
const freshWeek = () => DEFAULT_WEEK.map((d) => ({ ...d, done: false }));

let AppState = {
  activeTab: "workout",
  currentRoutine: "A",
  timerSeconds: 90,
  timerInterval: null,
  timerRunning: false,
  sessionStart: null,
  elapsedInterval: null,

  heightCm: 167,
  profile: { age: "", goalWeight: 76, activity: 1.55 },
  measurements: [{ date: todayStr(), weight: 83.0, waist: 106.0, note: "Inicio de plan" }],

  weekKey: weekKey(),
  weekSchedule: freshWeek(),

  workoutLogs: {},   // series de la sesión en curso
  lastPerf: {},      // última sesión terminada por ejercicio (para progresión)
  history: []        // sesiones terminadas
};

// --- Carga y Guardado en LocalStorage ---
function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      TRANSIENT_KEYS.forEach((k) => delete parsed[k]);
      AppState = { ...AppState, ...parsed, profile: { ...AppState.profile, ...(parsed.profile || {}) } };
    } else {
      // Migración desde la versión anterior: solo se conservan las mediciones
      const old = localStorage.getItem("fithome_state_v2");
      if (old) {
        const p = JSON.parse(old);
        if (Array.isArray(p.measurements) && p.measurements.length) AppState.measurements = p.measurements;
      }
    }
  } catch (e) {
    console.error("Error loading state", e);
  }
  if (AppState.weekKey !== weekKey()) {
    AppState.weekKey = weekKey();
    AppState.weekSchedule = freshWeek();
  }
  if (AppState.sessionStart && Date.now() - AppState.sessionStart > 4 * 3600 * 1000) AppState.sessionStart = null;
}

function saveState() {
  try {
    const copy = { ...AppState };
    TRANSIENT_KEYS.forEach((k) => delete copy[k]);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(copy));
  } catch (e) { /* almacenamiento lleno o bloqueado */ }
}

// --- Sonido de alarma (un único AudioContext, desbloqueado con el primer toque) ---
let _audioCtx = null;
function getAudio() {
  try {
    if (!_audioCtx) _audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (_audioCtx.state === "suspended") _audioCtx.resume();
  } catch (e) { /* sin audio */ }
  return _audioCtx;
}
document.addEventListener("pointerdown", getAudio, { once: true });

function playBeep(freq = 880, duration = 0.25) {
  const ctx = getAudio();
  if (!ctx) return;
  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.3, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch (e) { /* silenciado */ }
}

function playTimerComplete() {
  playBeep(880, 0.15);
  setTimeout(() => playBeep(880, 0.15), 200);
  setTimeout(() => playBeep(1200, 0.4), 400);
  if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
}

// --- Notificaciones Toast ---
function showToast(msg) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2600);
}

// --- Temporizador de descanso (basado en la hora real: no se desajusta con la pantalla bloqueada) ---
let timerEndAt = 0;

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${s < 10 ? "0" : ""}${s}`;
}

function updateTimerDisplay() {
  const el = document.getElementById("timerVal");
  if (el) el.textContent = formatTime(AppState.timerSeconds);
}

function tickTimer() {
  if (!AppState.timerRunning) return;
  const left = Math.max(0, Math.ceil((timerEndAt - Date.now()) / 1000));
  if (left !== AppState.timerSeconds) {
    AppState.timerSeconds = left;
    updateTimerDisplay();
  }
  if (left === 0) {
    clearInterval(AppState.timerInterval);
    AppState.timerRunning = false;
    playTimerComplete();
    showToast("🔔 ¡Descanso completado! A por la siguiente serie");
    const btn = document.getElementById("timerToggleBtn");
    if (btn) btn.textContent = "Iniciar";
  }
}

function startRestTimer(seconds = 90) {
  clearInterval(AppState.timerInterval);
  AppState.timerSeconds = seconds;
  AppState.timerRunning = true;
  timerEndAt = Date.now() + seconds * 1000;
  updateTimerDisplay();
  const btn = document.getElementById("timerToggleBtn");
  if (btn) btn.textContent = "Pausar";
  AppState.timerInterval = setInterval(tickTimer, 250);
}

function toggleTimer() {
  const btn = document.getElementById("timerToggleBtn");
  if (AppState.timerRunning) {
    tickTimer();
    clearInterval(AppState.timerInterval);
    AppState.timerRunning = false;
    if (btn) btn.textContent = "Reanudar";
  } else {
    startRestTimer(AppState.timerSeconds > 0 ? AppState.timerSeconds : 90);
  }
}

function resetTimer(seconds = 90) {
  clearInterval(AppState.timerInterval);
  AppState.timerRunning = false;
  AppState.timerSeconds = seconds;
  updateTimerDisplay();
  const btn = document.getElementById("timerToggleBtn");
  if (btn) btn.textContent = "Iniciar";
}

// --- Cronómetro de la sesión + pantalla siempre encendida ---
let wakeLock = null;
async function requestWakeLock() {
  try {
    if ("wakeLock" in navigator && !wakeLock) {
      wakeLock = await navigator.wakeLock.request("screen");
      wakeLock.addEventListener("release", () => { wakeLock = null; });
    }
  } catch (e) { /* no soportado */ }
}
function releaseWakeLock() {
  try { if (wakeLock) wakeLock.release(); } catch (e) {}
  wakeLock = null;
}

function updateElapsed() {
  const el = document.getElementById("elapsed");
  if (!el) return;
  const s = AppState.sessionStart ? Math.floor((Date.now() - AppState.sessionStart) / 1000) : 0;
  el.textContent = "⏱ " + formatTime(s);
}

function startSession() {
  if (!AppState.sessionStart) {
    AppState.sessionStart = Date.now();
    saveState();
  }
  clearInterval(AppState.elapsedInterval);
  AppState.elapsedInterval = setInterval(updateElapsed, 1000);
  updateElapsed();
  requestWakeLock();
}

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") {
    tickTimer();
    updateElapsed();
    if (AppState.sessionStart) requestWakeLock();
  }
});

// --- Renderizado de Rutinas & Ejercicios ---
// Descanso recomendado por ejercicio (s): más largo en ejercicios de pierna / multiarticulares
const REST = {
  def_pushup: 90, bulgarian_squat: 120, table_row: 90, towel_curl: 75, plank: 60,
  backpack_row: 90, assisted_pistol: 120, decline_pushup: 90, single_glute_bridge: 75,
  suitcase_carry: 60, pike_pushup: 90, reverse_lunge: 90, facepull_towel: 45, russian_twist: 45
};

// Progresión sin material: cuando llegas al tope de repeticiones en todas las series, sube de nivel
const PROGRESSIONS = {
  def_pushup: ["Flexión normal en suelo", "Pies elevados, mochila en la espalda o bajada de 4-5 s"],
  bulgarian_squat: ["Menos rango o apoyo de una mano", "Mochila cargada al pecho y bajada de 4 s"],
  table_row: ["Dobla las rodillas (cuerpo más vertical)", "Piernas estiradas y pies sobre una silla"],
  towel_curl: ["Puente con las dos piernas deslizando", "Una sola pierna cada vez"],
  plank: ["Plancha sobre rodillas", "Brazos más adelantados o plancha con elevación alterna de pierna"],
  backpack_row: ["Menos carga en la mochila", "Más libros, 3 s de bajada y 1 s de pausa arriba"],
  assisted_pistol: ["Silla más alta o más ayuda de la mano", "Silla más baja y menos ayuda"],
  decline_pushup: ["Pies en un escalón bajo", "Pies más altos o mochila en la espalda"],
  single_glute_bridge: ["Puente con las dos piernas", "Pie apoyado sobre un libro o mochila sobre la cadera"],
  suitcase_carry: ["Menos peso", "Más peso o 60 s por lado"],
  pike_pushup: ["Manos más cerca de los pies", "Pies elevados sobre una silla"],
  reverse_lunge: ["Apóyate en una pared", "Mochila al pecho y pausa de 2 s abajo"],
  facepull_towel: ["Menos elevación de manos", "Pausa de 3 s arriba en cada repetición"],
  russian_twist: ["Talones apoyados en el suelo", "Pies en el aire con la mochila"]
};

// Extrae el tope del rango de repeticiones ("8-15" → 15, "45s/lado" → 45)
function repTop(target) {
  const s = String(target);
  let m = s.match(/(\d+)\s*-\s*(\d+)/);
  if (m) return Number(m[2]);
  m = s.match(/^(\d+)/);
  return m ? Number(m[1]) : null;
}

function renderWorkoutView() {
  const container = document.getElementById("workoutExercises");
  if (!container) return;

  const routine = ROUTINES[AppState.currentRoutine];
  document.getElementById("routineTitle").textContent = routine.name;
  document.getElementById("routineDesc").textContent = routine.desc;

  document.querySelectorAll(".session-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.routine === AppState.currentRoutine);
  });

  let html = "";
  routine.exercises.forEach((item, exIdx) => {
    const ex = EXERCISES_DB[item.id];
    const logKey = `${AppState.currentRoutine}_${item.id}`;
    const savedLog = AppState.workoutLogs[logKey] || [];
    const prev = AppState.lastPerf[logKey];
    const top = repTop(item.targetReps);
    const rest = REST[item.id] || 90;
    const prog = PROGRESSIONS[item.id];

    let prevHtml = "";
    if (prev && prev.length) {
      prevHtml = `<div class="prev-perf">Última vez: ${prev.map((s) => esc(s.reps || "–") + (s.weight ? ` (${esc(s.weight)})` : "")).join(" · ")}</div>`;
      if (top && prev.length >= item.sets && prev.every((s) => s.reps >= top)) {
        prevHtml += `<div class="hint-up">⬆ Llegaste al tope en todas las series: pasa a la variante más difícil.</div>`;
      }
    }

    html += `
      <div class="exercise-card">
        <div class="ex-title-row">
          <div>
            <div class="ex-title">${exIdx + 1}. ${ex.name}</div>
            <div class="ex-muscles">${ex.muscles}</div>
          </div>
          <button class="btn btn-sm btn-outline" onclick="toggleSchematic('${item.id}')">📐 Esquema</button>
        </div>

        <div id="schematic_${item.id}" class="schematic-box" style="display: none;">
          <span class="schematic-badge">${ex.equipment}</span>
          <button class="anim-btn" onclick="toggleAnim(this)" title="Pausar / Reproducir animación">⏸</button>
          ${figureMarkup(ex)}
        </div>

        <div class="ex-cue"><strong>Consejo técnico:</strong> ${ex.cues}</div>
        ${prevHtml}
        ${prog ? `<details class="prog"><summary>Más fácil / más difícil</summary><div>➖ ${prog[0]}<br>➕ ${prog[1]}</div></details>` : ""}

        <table class="set-table">
          <thead>
            <tr><th>Serie</th><th>Objetivo</th><th>Carga extra</th><th>Reps / seg</th><th>Listo</th></tr>
          </thead>
          <tbody>
    `;

    for (let s = 1; s <= item.sets; s++) {
      const setLog = savedLog[s - 1] || { weight: "", reps: "", done: false };
      const repHint = prev && prev[s - 1] && prev[s - 1].reps ? prev[s - 1].reps : "10";
      html += `
        <tr>
          <td><strong>#${s}</strong></td>
          <td style="color: var(--text-muted); font-size: 0.75rem;">${item.targetReps}</td>
          <td><input type="text" class="set-input" placeholder="0 kg" value="${esc(setLog.weight)}"
              onchange="saveSetData('${logKey}', ${s - 1}, 'weight', this.value)" /></td>
          <td><input type="number" class="set-input" inputmode="numeric" placeholder="${repHint}" value="${esc(setLog.reps)}"
              onchange="saveSetData('${logKey}', ${s - 1}, 'reps', this.value)" /></td>
          <td><button class="check-set-btn ${setLog.done ? "done" : ""}" aria-label="Serie ${s} hecha"
              onclick="toggleSetDone('${logKey}', ${s - 1}, this, ${rest})">✓</button></td>
        </tr>
      `;
    }
    html += `</tbody></table></div>`;
  });

  container.innerHTML = html;
  bindFigures(container);
}

function ensureSet(logKey, setIdx) {
  if (!AppState.workoutLogs[logKey]) AppState.workoutLogs[logKey] = [];
  for (let i = 0; i <= setIdx; i++) {
    if (!AppState.workoutLogs[logKey][i]) AppState.workoutLogs[logKey][i] = { weight: "", reps: "", done: false };
  }
  return AppState.workoutLogs[logKey][setIdx];
}

window.saveSetData = function (logKey, setIdx, field, value) {
  ensureSet(logKey, setIdx)[field] = value;
  saveState();
};

window.toggleSetDone = function (logKey, setIdx, btn, rest = 90) {
  const set = ensureSet(logKey, setIdx);
  set.done = !set.done;
  btn.classList.toggle("done", set.done);
  saveState();
  if (set.done) {
    startSession();
    showToast(`✅ Serie completada · descanso ${rest} s`);
    startRestTimer(rest);
  }
};

window.toggleSchematic = function (id) {
  const el = document.getElementById(`schematic_${id}`);
  if (el) el.style.display = el.style.display === "none" ? "flex" : "none";
};

window.setRoutine = function (routineId) {
  AppState.currentRoutine = routineId;
  saveState();
  renderWorkoutView();
};

window.goToRoutine = function (routineId) {
  setRoutine(routineId);
  switchTab("workout");
};

// Guarda la sesión en el historial, guarda las marcas para la próxima vez y limpia las series
window.finishSession = function () {
  const r = AppState.currentRoutine;
  const routine = ROUTINES[r];
  let sets = 0, reps = 0;
  const perf = {};
  routine.exercises.forEach((it) => {
    const key = `${r}_${it.id}`;
    const done = (AppState.workoutLogs[key] || []).filter((s) => s && s.done);
    if (done.length) {
      perf[key] = done.map((s) => ({ weight: s.weight || "", reps: Number(s.reps) || 0 }));
      sets += done.length;
      done.forEach((s) => { reps += Number(s.reps) || 0; });
    }
  });
  if (!sets) { showToast("Marca al menos una serie para finalizar"); return; }
  if (!confirm(`¿Finalizar la sesión ${r}? Series completadas: ${sets}`)) return;

  Object.assign(AppState.lastPerf, perf);
  routine.exercises.forEach((it) => { delete AppState.workoutLogs[`${r}_${it.id}`]; });
  const minutes = AppState.sessionStart ? Math.max(1, Math.round((Date.now() - AppState.sessionStart) / 60000)) : null;
  AppState.history.unshift({ date: todayStr(), routine: r, sets, reps, minutes });
  AppState.history = AppState.history.slice(0, 60);
  const row = AppState.weekSchedule.find((d) => d.routine === r && !d.done);
  if (row) row.done = true;

  AppState.sessionStart = null;
  clearInterval(AppState.elapsedInterval);
  releaseWakeLock();
  resetTimer(90);
  saveState();
  renderWorkoutView();
  renderWeekPlan();
  renderHistory();
  updateElapsed();
  showToast("🎉 Sesión guardada. ¡Buen trabajo!");
};

// --- Renderizado del Plan Semanal ---
function renderWeekPlan() {
  const container = document.getElementById("weekList");
  if (!container) return;

  const todayName = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"][new Date().getDay()];
  const desc = {
    fuerza: "35-45 min · fuerza en casa",
    tenis: "Velocidad, reflejos y agilidad",
    descanso: "Caminar 30-45 min y movilidad"
  };

  let html = "";
  AppState.weekSchedule.forEach((day, idx) => {
    const isToday = day.day === todayName;
    html += `
      <div class="day-row ${isToday ? "today" : ""}">
        <div class="day-info">
          <div class="day-name">${day.day}</div>
          <div>
            <div class="day-type type-${day.type}">${day.label}</div>
            <div style="font-size: 0.72rem; color: var(--text-muted);">${day.sub || desc[day.type]}</div>
          </div>
        </div>
        <div class="day-actions">
          ${day.routine ? `<button class="btn btn-sm btn-outline" onclick="goToRoutine('${day.routine}')">Ir</button>` : ""}
          <button class="day-check ${day.done ? "done" : ""}" aria-label="Marcar ${day.day} como hecho" onclick="toggleDayDone(${idx})">✓</button>
        </div>
      </div>
    `;
  });
  container.innerHTML = html;

  const sum = document.getElementById("weekSummary");
  if (sum) {
    const sTotal = AppState.weekSchedule.filter((d) => d.type === "fuerza").length;
    const tTotal = AppState.weekSchedule.filter((d) => d.type === "tenis").length;
    const sDone = AppState.weekSchedule.filter((d) => d.type === "fuerza" && d.done).length;
    const tDone = AppState.weekSchedule.filter((d) => d.type === "tenis" && d.done).length;
    sum.innerHTML = `<span><strong>${sDone}/${sTotal}</strong>Fuerza</span><span><strong>${tDone}/${tTotal}</strong>Tenis</span>`;
  }
}

window.toggleDayDone = function (idx) {
  AppState.weekSchedule[idx].done = !AppState.weekSchedule[idx].done;
  saveState();
  renderWeekPlan();
  showToast(AppState.weekSchedule[idx].done ? "🎉 ¡Día completado! Gran trabajo" : "Marcado como pendiente");
};

function renderHistory() {
  const el = document.getElementById("historyList");
  if (!el) return;
  if (!AppState.history.length) {
    el.innerHTML = `<p class="small-note">Aún no hay sesiones. Al terminar una, pulsa «Finalizar sesión» en la pestaña Entrenar.</p>`;
    return;
  }
  el.innerHTML = AppState.history.slice(0, 6).map((h) => {
    const d = new Date(h.date + "T12:00:00").toLocaleDateString("es-ES", { day: "numeric", month: "short" });
    return `<div class="history-item"><div><strong>Sesión ${esc(h.routine)}</strong><div class="small-note">${d}</div></div>
      <div style="text-align:right;font-size:0.8rem;">${h.sets} series${h.reps ? ` · ${h.reps} reps` : ""}${h.minutes ? ` · ${h.minutes} min` : ""}</div></div>`;
  }).join("");
}

// --- Biblioteca de Todos los Ejercicios con Esquemáticas ---
function renderExerciseLibrary() {
  const container = document.getElementById("exerciseLibraryList");
  if (!container) return;

  let html = "";
  Object.values(EXERCISES_DB).forEach((ex) => {
    html += `
      <div class="exercise-card">
        <div class="ex-title-row">
          <div>
            <div class="ex-title">${ex.name}</div>
            <div class="ex-muscles">${ex.muscles}</div>
          </div>
          <span class="badge-tag">${ex.equipment}</span>
        </div>
        <div class="schematic-box">
          <button class="anim-btn" onclick="toggleAnim(this)" title="Pausar / Reproducir animación">⏸</button>
          ${figureMarkup(ex)}
        </div>
        <div class="ex-cue">
          <strong>Ejecución técnica:</strong> ${ex.cues}
        </div>
      </div>
    `;
  });
  container.innerHTML = html;
  bindFigures(container);
}

// --- Métricas Corporales: Peso, Cintura, IMC, Ratio Cintura/Altura ---
function calculateMetrics() {
  if (AppState.measurements.length === 0) return null;
  const latest = AppState.measurements[AppState.measurements.length - 1];
  const heightM = AppState.heightCm / 100;
  const imc = (latest.weight / (heightM * heightM)).toFixed(1);
  const whtr = (latest.waist / AppState.heightCm).toFixed(2);
  return { latest, imc, whtr };
}

// Ritmo de cambio de peso (kg/semana) en las últimas 4 semanas
function weeklyRate() {
  const ms = AppState.measurements;
  if (ms.length < 2) return null;
  const last = ms[ms.length - 1];
  const cutoff = new Date(last.date);
  cutoff.setDate(cutoff.getDate() - 28);
  const recent = ms.filter((m) => new Date(m.date) >= cutoff);
  const first = recent[0];
  const days = (new Date(last.date) - new Date(first.date)) / 86400000;
  if (days < 6) return null;
  return (last.weight - first.weight) / (days / 7);
}

function renderGoals(m) {
  const start = AppState.measurements[0];
  const goal = Number(AppState.profile.goalWeight) || 76;
  const bar = document.getElementById("goalBar");
  const goalText = document.getElementById("goalText");
  const rateText = document.getElementById("rateText");
  if (!bar || !goalText || !rateText) return;

  const total = start.weight - goal;
  const pct = total <= 0 ? 100 : Math.min(100, Math.max(0, ((start.weight - m.latest.weight) / total) * 100));
  bar.style.width = pct.toFixed(0) + "%";

  const left = m.latest.weight - goal;
  const w = m.latest.waist;
  const target = w > 102 ? 102 : w > 94 ? 94 : Math.round(AppState.heightCm * 0.5 * 10) / 10;
  goalText.innerHTML =
    (left > 0 ? `Peso: faltan <strong>${left.toFixed(1)} kg</strong> para tu meta de ${goal} kg.` : "🎉 ¡Meta de peso alcanzada!") +
    `<br>Cintura: ${w.toFixed(1)} cm · próximo hito <strong>${target} cm</strong>` +
    (w > target ? ` (faltan ${(w - target).toFixed(1)} cm).` : ".");

  const r = weeklyRate();
  if (r === null) {
    rateText.textContent = "Registra al menos dos pesajes con 1 semana de diferencia para ver tu ritmo.";
    return;
  }
  const pctBW = (-r / m.latest.weight) * 100;
  let msg;
  if (r >= 0.1) msg = "⚠️ Tu peso está subiendo. Revisa calorías y pasos diarios.";
  else if (pctBW > 1) msg = "⚠️ Pierdes demasiado rápido: aumenta ~150-200 kcal para proteger el músculo.";
  else if (pctBW >= 0.5) msg = "✅ Ritmo ideal para perder grasa conservando músculo.";
  else if (pctBW >= 0.25) msg = "👍 Ritmo lento pero sostenible.";
  else msg = "➖ Peso estancado. Si dura 2-3 semanas, baja ~100-150 kcal o suma pasos.";
  rateText.innerHTML = `Ritmo: <strong>${r > 0 ? "+" : ""}${r.toFixed(2)} kg/semana</strong> (${pctBW.toFixed(1)} % del peso). ${msg}`;
}

function renderProgressView() {
  const m = calculateMetrics();
  if (!m) return;

  const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  set("metricWeight", m.latest.weight.toFixed(1));
  set("metricWaist", m.latest.waist.toFixed(1));
  set("metricImc", m.imc);
  const whtrEl = document.getElementById("metricWhtr");
  if (whtrEl) {
    whtrEl.textContent = m.whtr;
    whtrEl.style.color = m.whtr > 0.55 ? "#ef4444" : m.whtr > 0.5 ? "#f97316" : "#10b981";
  }

  const listEl = document.getElementById("measurementsHistory");
  if (listEl) {
    let listHtml = "";
    [...AppState.measurements].reverse().forEach((item, revIdx) => {
      const origIdx = AppState.measurements.length - 1 - revIdx;
      listHtml += `
        <div class="history-item">
          <div>
            <strong>${esc(item.date)}</strong>
            <div style="font-size: 0.75rem; color: var(--text-muted);">${esc(item.note || "")}</div>
          </div>
          <div style="display: flex; align-items: center; gap: 14px;">
            <span><strong>${item.weight}</strong> kg</span>
            <span><strong>${item.waist}</strong> cm</span>
            ${origIdx > 0 ? `<button class="del-btn" aria-label="Borrar registro" onclick="deleteMeasurement(${origIdx})">✕</button>` : ""}
          </div>
        </div>`;
    });
    listEl.innerHTML = listHtml;
  }

  renderGoals(m);
  drawProgressChart();
}

// --- Nutrición: proteína, calorías y macros estimados ---
// Proteína 1,6-2,2 g/kg (metarregresión Refalo 2025); déficit moderado de ~400 kcal/día
function renderNutrition() {
  const m = calculateMetrics();
  if (!m) return;
  const w = m.latest.weight;
  const tgt = Math.round(w * 1.8);
  const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  set("metricProtein", `${tgt}g`);
  set("metricProteinRange", `${Math.round(w * 1.6)}–${Math.round(w * 2.2)} g`);

  const box = document.getElementById("nutritionCalc");
  if (!box) return;
  const age = Number(AppState.profile.age);
  if (!age) {
    box.innerHTML = `<p class="small-note">Introduce tu edad para calcular tus calorías y macros.</p>`;
    return;
  }
  const bmr = 10 * w + 6.25 * AppState.heightCm - 5 * age + 5; // Mifflin-St Jeor (varón)
  const tdee = bmr * AppState.profile.activity;
  const kcal = Math.round(Math.max(tdee - 400, bmr) / 10) * 10;
  const fat = Math.round(w * 0.8);
  const carbs = Math.max(0, Math.round((kcal - tgt * 4 - fat * 9) / 4));
  box.innerHTML = `
    <div class="metric-grid">
      <div class="metric-card"><div class="metric-label">Mantenimiento</div><div class="metric-num">${Math.round(tdee / 10) * 10}<span class="metric-unit"> kcal</span></div></div>
      <div class="metric-card highlight"><div class="metric-label">Objetivo (−400)</div><div class="metric-num">${kcal}<span class="metric-unit"> kcal</span></div></div>
      <div class="metric-card"><div class="metric-label">Hidratos</div><div class="metric-num" style="color:var(--cyan)">${carbs}<span class="metric-unit"> g</span></div></div>
      <div class="metric-card"><div class="metric-label">Grasas</div><div class="metric-num" style="color:var(--orange)">${fat}<span class="metric-unit"> g</span></div></div>
    </div>
    <p class="small-note">Estimación (Mifflin-St Jeor). Un déficit de ~400 kcal supone unos 0,4 kg/semana. Ajusta tras 2-3 semanas según tu ritmo real. Como actividad añadida, apunta a 8.000-10.000 pasos diarios.</p>`;
}

function drawProgressChart() {
  const box = document.getElementById("chartBox");
  if (!box) return;

  const data = AppState.measurements;
  if (data.length < 2) {
    box.innerHTML = `
      <div style="display:flex; height:100%; align-items:center; justify-content:center; color:var(--text-muted); font-size:0.85rem;">
        Añade al menos 2 registros para ver la curva de evolución
      </div>`;
    return;
  }

  const w = box.clientWidth || 320;
  const h = 180;
  const pad = 35;

  const weights = data.map((d) => d.weight);
  const waists = data.map((d) => d.waist);

  const minWeight = Math.min(...weights) - 1;
  const maxWeight = Math.max(...weights) + 1;
  const minWaist = Math.min(...waists) - 1;
  const maxWaist = Math.max(...waists) + 1;

  const getX = (i) => pad + (i / (data.length - 1)) * (w - 2 * pad);
  const getYWeight = (val) => h - pad - ((val - minWeight) / (maxWeight - minWeight || 1)) * (h - 2 * pad);
  const getYWaist = (val) => h - pad - ((val - minWaist) / (maxWaist - minWaist || 1)) * (h - 2 * pad);

  // Línea peso (verde)
  let pathWeight = `M ${getX(0)} ${getYWeight(data[0].weight)}`;
  data.forEach((d, i) => { if (i > 0) pathWeight += ` L ${getX(i)} ${getYWeight(d.weight)}`; });

  // Línea cintura (cyan)
  let pathWaist = `M ${getX(0)} ${getYWaist(data[0].waist)}`;
  data.forEach((d, i) => { if (i > 0) pathWaist += ` L ${getX(i)} ${getYWaist(d.waist)}`; });

  let svg = `
    <svg width="100%" height="100%" viewBox="0 0 ${w} ${h}">
      <!-- Rejilla -->
      <line x1="${pad}" y1="${pad}" x2="${w - pad}" y2="${pad}" stroke="#334155" stroke-dasharray="3"/>
      <line x1="${pad}" y1="${h/2}" x2="${w - pad}" y2="${h/2}" stroke="#334155" stroke-dasharray="3"/>
      <line x1="${pad}" y1="${h - pad}" x2="${w - pad}" y2="${h - pad}" stroke="#334155"/>

      <!-- Trazos de línea -->
      <path d="${pathWeight}" fill="none" stroke="#10b981" stroke-width="3" stroke-linecap="round"/>
      <path d="${pathWaist}" fill="none" stroke="#06b6d4" stroke-width="3" stroke-linecap="round" stroke-dasharray="4"/>

      <!-- Puntos Peso -->
      ${data.map((d, i) => `
        <circle cx="${getX(i)}" cy="${getYWeight(d.weight)}" r="4" fill="#10b981"/>
        <text x="${getX(i)}" y="${getYWeight(d.weight) - 8}" font-size="9" fill="#10b981" text-anchor="middle" font-weight="bold">${d.weight}</text>
      `).join("")}

      <!-- Puntos Cintura -->
      ${data.map((d, i) => `
        <circle cx="${getX(i)}" cy="${getYWaist(d.waist)}" r="3" fill="#06b6d4"/>
        <text x="${getX(i)}" y="${getYWaist(d.waist) + 14}" font-size="8" fill="#06b6d4" text-anchor="middle">${d.waist}cm</text>
      `).join("")}

      <text x="${pad}" y="${h - 8}" font-size="8" fill="#94a3b8">${data[0].date.slice(5)}</text>
      <text x="${w - pad}" y="${h - 8}" font-size="8" fill="#94a3b8" text-anchor="end">${data[data.length - 1].date.slice(5)}</text>
      <!-- Leyenda -->
      <circle cx="${pad + 10}" cy="15" r="4" fill="#10b981"/>
      <text x="${pad + 20}" y="18" font-size="9" fill="#e2e8f0">Peso (kg)</text>
      <circle cx="${pad + 90}" cy="15" r="4" fill="#06b6d4"/>
      <text x="${pad + 100}" y="18" font-size="9" fill="#e2e8f0">Cintura (cm)</text>
    </svg>
  `;

  box.innerHTML = svg;
}

window.addMeasurement = function () {
  const weightInput = document.getElementById("newWeight");
  const waistInput = document.getElementById("newWaist");
  const noteInput = document.getElementById("newNote");

  const weight = parseFloat(weightInput.value);
  const waist = parseFloat(waistInput.value);
  const note = noteInput.value.trim();

  if (isNaN(weight) || isNaN(waist) || weight < 30 || weight > 300 || waist < 40 || waist > 250) {
    showToast("Revisa el peso (kg) y la cintura (cm)");
    return;
  }

  const entry = { date: todayStr(), weight, waist, note: note || "Control rutinario" };
  const last = AppState.measurements[AppState.measurements.length - 1];
  if (last && last.date === entry.date) AppState.measurements[AppState.measurements.length - 1] = entry; // un registro por día
  else AppState.measurements.push(entry);

  saveState();
  renderProgressView();
  renderNutrition();
  showToast("📊 Medición registrada con éxito");
  weightInput.value = "";
  waistInput.value = "";
  noteInput.value = "";
};

window.deleteMeasurement = function (idx) {
  if (confirm("¿Seguro que deseas eliminar este registro?")) {
    AppState.measurements.splice(idx, 1);
    saveState();
    renderProgressView();
    renderNutrition();
  }
};

window.saveProfile = function () {
  const g = parseFloat(document.getElementById("goalWeight")?.value);
  const a = parseInt(document.getElementById("profAge")?.value, 10);
  const act = parseFloat(document.getElementById("profActivity")?.value);
  if (g > 30) AppState.profile.goalWeight = g;
  AppState.profile.age = a > 10 && a < 100 ? a : "";
  if (act) AppState.profile.activity = act;
  saveState();
  renderProgressView();
  renderNutrition();
};

// --- Copia de seguridad (los datos viven solo en este teléfono) ---
window.exportData = function () {
  const data = {
    app: "fithome", version: 3, exportedAt: new Date().toISOString(),
    heightCm: AppState.heightCm, profile: AppState.profile,
    measurements: AppState.measurements, history: AppState.history, lastPerf: AppState.lastPerf
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `fithome-copia-${todayStr()}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast("💾 Copia descargada");
};

window.importData = function (input) {
  const file = input.files && input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const d = JSON.parse(reader.result);
      const ms = (d.measurements || []).filter((m) => m && m.weight > 0 && m.waist > 0);
      if (!ms.length) throw new Error("sin mediciones");
      AppState.measurements = ms;
      if (d.profile) AppState.profile = { ...AppState.profile, ...d.profile };
      if (Array.isArray(d.history)) AppState.history = d.history;
      if (d.lastPerf) AppState.lastPerf = d.lastPerf;
      saveState();
      renderAll();
      showToast("✅ Copia restaurada");
    } catch (e) {
      showToast("Archivo no válido");
    }
    input.value = "";
  };
  reader.readAsText(file);
};

// --- Navegación entre Pestañas ---
function switchTab(tabId) {
  AppState.activeTab = tabId;
  document.querySelectorAll(".tab-view").forEach((view) => view.classList.remove("active"));
  const activeView = document.getElementById(`view-${tabId}`);
  if (activeView) activeView.classList.add("active");

  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === tabId);
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
  if (tabId === "progress") setTimeout(renderProgressView, 50);
  if (tabId === "nutrition") renderNutrition();
}

function renderAll() {
  renderWeekPlan();
  renderHistory();
  renderWorkoutView();
  renderProgressView();
  renderNutrition();
  updateTimerDisplay();
  updateElapsed();
  const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
  setVal("goalWeight", AppState.profile.goalWeight);
  setVal("profAge", AppState.profile.age);
  setVal("profActivity", String(AppState.profile.activity));
}

// --- Inicialización ---
document.addEventListener("DOMContentLoaded", () => {
  loadState();

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }

  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  if (typeof attachFigures === "function") attachFigures();

  // Abre la sesión que toca hoy (si no hay una en curso)
  const todayName = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"][new Date().getDay()];
  const todayRow = AppState.weekSchedule.find((d) => d.day === todayName && d.routine);
  if (todayRow && !AppState.sessionStart) AppState.currentRoutine = todayRow.routine;

  renderAll();
  renderExerciseLibrary();
  if (AppState.sessionStart) startSession();
  if (typeof startFigureLoop === "function") startFigureLoop();
});
