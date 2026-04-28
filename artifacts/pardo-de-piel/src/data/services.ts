export type Service = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  benefits?: string[];
  protocol?: string[];
  ideal?: string;
  duration?: string;
  sessions?: string;
};

export type Category = {
  id: string;
  name: string;
  subtitle: string;
  image?: string;
  services: Service[];
};

export const categories: Category[] = [
  {
    id: "faciales",
    name: "Tratamientos Faciales",
    subtitle:
      "Cuidado especializado para una piel sana, luminosa y equilibrada.",
    image: "/images/category-faciales.jpg",
    services: [
      {
        id: "higiene-facial-esencial",
        name: "Higiene Facial Esencial",
        tagline: "La base fundamental para una dermis impecable.",
        description:
          "Protocolo de purificación diseñado para restaurar el equilibrio biológico y la vitalidad de la piel. A través de una cuidadosa secuencia de limpieza profunda, exfoliación controlada y vaporización, logramos una oxigenación óptima que libera los poros de impurezas y residuos ambientales. Culmina con tonificación e hidratación intensiva que estimula la renovación celular, devolviendo al rostro una textura aterciopelada, una apariencia saludable y una luminosidad renovada desde el interior.",
        benefits: [
          "Limpieza profunda y oxigenación dérmica.",
          "Renovación celular y textura aterciopelada.",
          "Luminosidad y apariencia saludable inmediata.",
        ],
      },
      {
        id: "limpieza-facial-plus",
        name: "Limpieza Facial Plus",
        tagline: "Protocolo de personalización avanzada en 15 etapas.",
        description:
          "Una experiencia de renovación absoluta. Representa la cúspide de la higiene facial, diseñado meticulosamente tras un diagnóstico profesional de la dermis para atender sus necesidades biológicas específicas. Es un ritual integral que fusiona la ciencia estética con el bienestar sensorial, logrando una transformación visible en la textura, claridad y salud de la piel desde la primera sesión.",
        protocol: [
          "Fase de purificación y apertura: doble limpieza, dermolimpiador especializado, exfoliación y vaporización para una desincrustación impecable.",
          "Fase de extracción y asepsia: extracción manual minuciosa, agentes antisépticos y alta frecuencia para una recuperación dérmica inmediata y oxigenación celular profunda.",
          "Fase de nutrición e innovación: tonificación equilibrante, ampolleta de alta concentración, aparatología de vanguardia, mascarilla personalizada y terapia de domo LED.",
          "Fase de finalización y bienestar: masaje relajante en cuello, hombros y escote, hidratación intensiva y protección solar de amplio espectro.",
        ],
      },
      {
        id: "microdermoabrasion",
        name: "Microdermoabrasión",
        tagline: "La ciencia de una textura impecable y una luminosidad absoluta.",
        description:
          "Protocolo de exfoliación mecánica avanzada que utiliza tecnología de punta de diamante para realizar un pulido controlado sobre la superficie dérmica. Elimina con precisión milimétrica las capas de células queratinizadas, impurezas y asperezas. Al desprender las capas superficiales de forma segura y uniforme, estimula la regeneración celular y la producción de colágeno desde el interior.",
        benefits: [
          "Perfeccionamiento del relieve: suaviza líneas de expresión y refina texturas irregulares.",
          "Luminosidad instantánea: elimina el tono opaco devolviendo el brillo natural.",
          "Permeabilidad dérmica: prepara la piel para la absorción óptima de activos de lujo.",
        ],
      },
      {
        id: "facial-glow",
        name: "Facial Glow",
        tagline: "Infusión de luminosidad y vitalidad.",
        description:
          "Tratamiento de choque para pieles con signos de fatiga, deshidratación o falta de vitalidad. La solución de alta gama para devolverle al rostro su esplendor natural mediante una sinergia de hidratación avanzada y tecnología lumínica.",
        protocol: [
          "Preparación delicada: doble limpieza de alta tolerancia y exfoliación gentil para respetar el equilibrio cutáneo.",
          "Infusión de activos: técnicas manuales y aparatología vehiculizan principios activos altamente hidratantes e iluminadores que restauran la barrera hidrolipídica y unifican el tono.",
          "Terapia de luz y bienestar: mascarilla revitalizante potenciada con domo LED, mientras un masaje facial estimula la microcirculación y el drenaje de toxinas.",
          "Sellado de perfección: hidratación intensiva y protección solar de amplio espectro para un acabado sedoso y un efecto glow inmediato y duradero.",
        ],
      },
      {
        id: "facial-control-acne",
        name: "Facial Control-Acné",
        tagline: "Protocolo equilibrante y calmante.",
        description:
          "Tratamiento especializado para pieles grasas, mixtas o con tendencia acneica. Su enfoque se centra en calmar, regular el exceso de grasa y controlar brotes activos sin comprometer la barrera cutánea, integrando activos seborreguladores, antiinflamatorios y antibacterianos.",
        benefits: [
          "Purificación selectiva: limpieza profunda que reduce la proliferación bacteriana y elimina obstrucciones foliculares.",
          "Tecnología avanzada: alta frecuencia y aparatología de precisión que oxigenan los tejidos y aceleran la recuperación de las lesiones.",
          "Calma terapéutica: concentrados que disminuyen el enrojecimiento y alivian la inflamación, restaurando el confort inmediato de la piel.",
        ],
      },
      {
        id: "facial-despigmentante",
        name: "Facial Despigmentante",
        tagline: "La búsqueda de un tono impecable y una claridad absoluta.",
        description:
          "Tratamiento diseñado para intervenir con precisión sobre las irregularidades cromáticas de la piel, atenuando la hiperpigmentación y restaurando la homogeneidad. Protocolo de elección para pieles afectadas por daño solar, pigmentación post-inflamatoria, pérdida de vitalidad o tono desigual.",
        protocol: [
          "Intervención melánica: activos despigmentantes de última generación que actúan sobre la síntesis de melanina y previenen nuevos depósitos.",
          "Escudo antioxidante: concentrados vitamínicos y antioxidantes que neutralizan el estrés oxidativo responsable del envejecimiento prematuro y la opacidad cutánea.",
          "Refinamiento de la textura: exfoliación química o enzimática controlada que acelera la renovación celular para revelar una piel nueva, sedosa y de tono uniforme.",
        ],
      },
      {
        id: "facial-sensitive",
        name: "Facial Sensitive",
        tagline: "Un refugio de bienestar para las pieles más delicadas.",
        description:
          "Protocolo de alta especialidad diseñado para restaurar la paz y el equilibrio en pieles reactivas, irritadas o con tendencia al enrojecimiento. Se centra en la reparación profunda de la barrera cutánea con una metodología de intervención mínima y máxima eficacia. Ideal para devolver el confort absoluto a la dermis respetando su umbral de tolerancia.",
        benefits: [
          "Alivio instantáneo: disminución inmediata de la reactividad y el enrojecimiento cutáneo.",
          "Hidratación plasmática: humedad profunda que suaviza y flexibiliza el tejido.",
          "Resiliencia dérmica: fortalece las defensas naturales para una menor sensibilidad a largo plazo.",
        ],
        ideal:
          "Pacientes con rosácea leve, pieles deshidratadas o irritadas. Altamente recomendado como sesión de apertura para quienes inician su camino en el cuidado profesional de la piel.",
      },
      {
        id: "facial-anti-age",
        name: "Facial Anti-Age",
        tagline: "Arquitectura y firmeza: el ritual definitivo para desafiar el tiempo.",
        description:
          "Protocolo avanzado que ayuda a combatir la flacidez y las líneas de expresión mediante una sinergia de activos antioxidantes, aparatología especializada y masaje lifting en rostro, cuello y escote. Diseñado para estimular la síntesis de colágeno y elastina, devuelve la densidad, luminosidad y vitalidad a las pieles maduras o con signos de envejecimiento prematuro mejorando la textura cutánea y suavizando líneas de expresión progresivamente.",
      },
      {
        id: "facial-oxigenante",
        name: "Facial Oxigenante",
        tagline: "Resplandor y vitalidad — un soplo de vida para pieles estresadas.",
        description:
          "Ideal para rostros fatigados, piel apagada, fumadores o expuestos a la contaminación. Utiliza activos oxigenantes y antioxidantes, así como masajes estimulantes para potenciar la respiración celular. Libera las toxinas acumuladas y restaura la microcirculación, devolviendo la claridad y el frescor perdido de manera progresiva.",
        benefits: [
          "Luminosidad inmediata.",
          "Eliminación de signos de fatiga.",
          "Una dermis profundamente revitalizada.",
        ],
      },
      {
        id: "hollywood-peel",
        name: "Hollywood Peel",
        tagline: "El secreto de la alfombra roja — perfección instantánea sin tiempo de recuperación.",
        description:
          "Procedimiento no invasivo, estándar de oro para eventos especiales. Mejora la textura de la piel, estimula colágeno y elastina, controla la secreción sebácea y aporta un efecto glow cinematográfico desde la primera sesión. Combinación perfecta entre rejuvenecimiento térmico y purificación profunda.",
        benefits: [
          "Mejora de la textura cutánea.",
          "Tono uniforme y radiante.",
          "Suavidad de porcelana.",
        ],
      },
      {
        id: "microneedling",
        name: "Microneedling (Dermapen)",
        tagline: "Inducción de colágeno mediante micropunción de precisión.",
        description:
          "Tratamiento de vanguardia que utiliza microagujas estériles para crear canales de absorción profunda, vehiculizando activos de alta concentración. Esta técnica de bioestimulación natural es imbatible para tratar cicatrices de acné, manchas y líneas finas, forzando una renovación total de la arquitectura cutánea.",
        benefits: [
          "Mejora textura, luminosidad y unifica el tono.",
          "Atenúa líneas de expresión.",
          "Disminuye manchas y cicatrices.",
        ],
        sessions: "6 a 8 sesiones para resultados óptimos.",
      },
      {
        id: "radiofrecuencia-facial",
        name: "Radiofrecuencia Facial",
        tagline: "Vanguardia en tensado cutáneo no invasivo.",
        description:
          "Mediante la emisión de energía de radiofrecuencia controlada, generamos un calentamiento profundo en las capas dérmicas estimulando directamente a los fibroblastos. Provoca una contracción inmediata de las fibras de colágeno existentes y activa la neocitogénesis de forma progresiva. El resultado es un efecto lifting natural que redefine el contorno del rostro, restaura la elasticidad perdida y mejora la densidad de la piel.",
        benefits: [
          "Definición del óvalo facial: precisión sobre la flacidez del rostro y cuello.",
          "Bio-estimulación profunda: suaviza líneas de expresión y mejora la textura dérmica.",
          "Luminosidad recobrada: activos reafirmantes y calmantes que potencian el resplandor.",
        ],
        ideal:
          "Pieles con flacidez leve a moderada, pérdida de densidad o desdibujamiento del contorno facial.",
        sessions:
          "8 a 10 sesiones para consolidar los cambios estructurales, complementado con cuidado en casa.",
      },
      {
        id: "lifting-periocular",
        name: "Lifting Periocular",
        tagline: "Arquitectura de la mirada.",
        description:
          "Protocolo de alta especialidad que utiliza tecnología de radiofrecuencia diseñada específicamente para intervenir con seguridad la delicada anatomía del contorno de ojos. Mediante una entrega de calor térmico controlado, estimulamos la síntesis de colágeno y elastina en las capas más finas de la dermis, logrando un tensado cutáneo que desafía los signos del cansancio.",
        benefits: [
          "Efecto lifting y tensado del párpado inferior y contorno.",
          "Atenuación de líneas de expresión con textura sedosa.",
          "Acción descongestiva integral que disminuye bolsas e inflamación.",
        ],
        ideal:
          "Pacientes con mirada cansada, flacidez leve o como protocolo de prevención avanzada.",
        sessions: "8 a 10 sesiones potenciadas por cuidado domiciliario específico para ojos.",
      },
      {
        id: "hydralips",
        name: "HydraLips",
        tagline: "Revitalización y redensificación labial.",
        description:
          "Tratamiento de alta especialidad diseñado para restaurar la salud y la estética del área labial. Mediante microneedling con dispositivos de precisión, creamos microcanales que permiten la infusión profunda de complejos hialurónicos y vitaminas. No busca aportar volumen artificial, sino optimizar la estructura interna de los labios, devolviéndoles su turgencia, color y suavidad original.",
        benefits: [
          "Hidratación plasmática profunda: elimina la resequedad extrema y repara labios agrietados.",
          "Refinamiento de textura: atenúa líneas finas e irregularidades del relieve labial.",
          "Efecto gloss y color: revitaliza el tono natural de la mucosa con luminosidad jugosa.",
        ],
        ideal:
          "Labios con signos de deshidratación, pérdida de frescura o líneas verticales prematuras.",
      },
      {
        id: "bioestimulacion-capilar",
        name: "Bioestimulación Capilar",
        tagline: "Terapia de fortalecimiento y regeneración folicular.",
        description:
          "Protocolo avanzado de ingeniería capilar que interviene en el ciclo de vida del cabello. Mediante microestimulación de precisión, activamos la microcirculación sanguínea del cuero cabelludo, optimizando el aporte de nutrientes y oxígeno al folículo piloso. No solo frena la caída prematura, sino que despierta el potencial de crecimiento.",
        benefits: [
          "Arquitectura folicular: fortalece la raíz desde el interior.",
          "Revitalización y grosor: incrementa el diámetro de la fibra capilar.",
          "Equilibrio y bienestar: masaje neurosensorial que reduce el estrés oxidativo.",
        ],
        ideal:
          "Pérdida de densidad, cabello debilitado por estrés, afinamiento progresivo o caída leve a moderada.",
        sessions: "6 a 8 sesiones para una transformación estructural.",
      },
    ],
  },
  {
    id: "corporales",
    name: "Tratamientos Corporales",
    subtitle: "Escultura, firmeza y bienestar para todo el cuerpo.",
    image: "/images/category-corporales.jpg",
    services: [
      {
        id: "radiofrecuencia-corporal",
        name: "Radiofrecuencia Corporal",
        tagline: "Escultura y firmeza dérmica — ingeniería térmica avanzada.",
        description:
          "Estándar de oro en la remodelación corporal sin cirugía. Mediante ondas electromagnéticas de precisión, generamos un gradiente térmico controlado que penetra hasta las capas más profundas. Estimula a los fibroblastos provocando la contracción de las fibras de colágeno y desencadenando producción progresiva de nueva elastina. Una apariencia visiblemente más tonificada, lisa y rejuvenecida.",
        benefits: [
          "Arquitectura corporal: firmeza y compactación del tejido.",
          "Definición de contornos: efecto tensor visible en la silueta.",
          "Vitalidad dérmica: piel más densa, luminosa y rejuvenecida.",
        ],
        sessions:
          "8 a 10 sesiones para consolidar la remodelación, mantenimiento con cuidado especializado en casa.",
      },
      {
        id: "cavitacion",
        name: "Cavitación",
        tagline: "Reducción de grasa localizada y modelado del contorno.",
        description:
          "Tratamiento corporal no invasivo e indoloro que ayuda a la ruptura/adelgazamiento de la célula grasa, permitiendo que la grasa almacenada se libere y sea eliminada de forma natural a través del sistema linfático. Ideal para moldear el contorno corporal y complementar programas reductivos.",
        benefits: [
          "Reduce medidas.",
          "Ayuda a reducir grasa localizada.",
          "Moldea el contorno corporal.",
          "Mejora el aspecto de la piel.",
          "No invasivo, indoloro y relajante.",
        ],
      },
      {
        id: "lipolaser",
        name: "Lipoláser",
        tagline: "Energía láser para reducción de medidas y grasa localizada.",
        description:
          "Tratamiento corporal no invasivo e indoloro que utiliza energía láser de baja intensidad para estimular la liberación del contenido graso de los adipocitos. Reduce el tamaño de la célula grasa permitiendo que sea eliminada de forma natural a través del sistema linfático.",
        benefits: [
          "Reduce medidas.",
          "Ayuda a reducir grasa localizada.",
          "Moldea el contorno corporal.",
          "No invasivo, indoloro y relajante.",
          "Ideal como complemento de otros tratamientos.",
        ],
      },
      {
        id: "vacumterapia",
        name: "Vacumterapia",
        tagline: "Drenaje, firmeza y redefinición corporal.",
        description:
          "Técnica de succión mecánica controlada que actúa sobre las capas profundas del tejido dérmico y subdérmico. A través de presiones negativas precisas, estimulamos la microcirculación sanguínea y linfática, movilizando toxinas y activando la regeneración celular natural. Protocolo de excelencia para combatir la celulitis, reducir medidas y devolver firmeza a tejidos flácidos.",
        benefits: [
          "Drenaje linfático profundo: reduce edema e inflamación tisular.",
          "Activación circulatoria: mejora el aporte de oxígeno y nutrientes.",
          "Remodelación corporal: actúa sobre los nódulos de celulitis.",
          "Efecto tensor: estimula la producción de colágeno.",
        ],
        ideal:
          "Celulitis, retención de líquidos, flacidez y contorno corporal. Zonas: abdomen, muslos, glúteos, brazos y espalda.",
      },
      {
        id: "maderoterapia",
        name: "Maderoterapia",
        tagline: "Escultura natural con el poder de la madera.",
        description:
          "Tratamiento corporal no invasivo que utiliza instrumentos de madera anatómicos diseñados para adaptarse a las diferentes zonas del cuerpo. Estimula el sistema linfático, mejora la circulación y moviliza el tejido adiposo, ayudando a remodelar la silueta de forma natural. Un ritual que moldea, tonifica y revitaliza, favoreciendo la eliminación de toxinas y mejorando la apariencia de la piel.",
        benefits: [
          "Escultura corporal: define cintura, abdomen y glúteos con precisión.",
          "Anti-celulítico: rompe los depósitos de grasa y mejora la textura.",
          "Drenaje y desintoxicación: activa el flujo linfático.",
          "Relajación profunda: el calor natural de la madera reduce el estrés muscular.",
        ],
        ideal:
          "Reducción de medidas, celulitis y modelado de silueta. Complemento ideal con cavitación o radiofrecuencia corporal.",
      },
      {
        id: "microdermoabrasion-corporal",
        name: "Microdermoabrasión Corporal",
        tagline: "Renovación dérmica de precisión — versión corporal.",
        description:
          "Protocolo de exfoliación mecánica avanzada que aplica tecnología de punta de diamante sobre la superficie corporal para realizar un pulido controlado y uniforme. Elimina células queratinizadas muertas, impurezas y asperezas que opacan y envejecen la piel del cuerpo. Estimula la renovación celular y la producción de colágeno desde el interior.",
        benefits: [
          "Perfeccionamiento del relieve: suaviza textura irregular y atenúa cicatrices superficiales, estrías incipientes y manchas leves.",
          "Luminosidad instantánea: elimina el tono opaco y devuelve uniformidad natural.",
          "Permeabilidad dérmica: prepara la piel para tratamientos posteriores.",
        ],
        ideal: "Espalda, escote, brazos, glúteos y cualquier zona que requiera renovación superficial.",
      },
      {
        id: "tratamiento-despigmentante-corporal",
        name: "Tratamiento Despigmentante Corporal",
        tagline: "La búsqueda de un tono uniforme en cada centímetro.",
        description:
          "Extiende la precisión del protocolo facial despigmentante a todo el cuerpo. Diseñado para revelar progresivamente una piel más clara, uniforme y luminosa.",
        benefits: [
          "Intervención melánica: activos despigmentantes que inhiben la síntesis de melanina.",
          "Escudo antioxidante: vitamina C y antioxidantes que neutralizan el estrés oxidativo.",
          "Exfoliación controlada: acelera la renovación celular para un tono más uniforme.",
        ],
        ideal:
          "Manchas solares en escote, brazos y piernas; hiperpigmentación por depilación o fricción; cicatrices superficiales y tono irregular.",
      },
      {
        id: "limpieza-profunda-espalda",
        name: "Limpieza Profunda de Espalda",
        tagline: "Purificación total para la zona dorsal.",
        description:
          "La espalda es una de las zonas más propensas a la acumulación de impurezas, exceso de sebo y brotes acneicos. Este protocolo replica la rigurosidad de la Higiene Facial Plus en la zona dorsal, abordando en profundidad cada poro y folículo.",
        protocol: [
          "Doble limpieza + exfoliación profunda.",
          "Vaporización y extracción manual.",
          "Alta frecuencia + mascarilla purificante.",
          "Hidratación y protección final.",
        ],
      },
      {
        id: "limpieza-profunda-gluteos",
        name: "Limpieza Profunda de Glúteos",
        tagline: "Cuidado especializado y regeneración.",
        description:
          "Tratamiento de alta especialidad para la zona glútea, una región que con frecuencia presenta foliculitis, piel rugosa y poros dilatados. Purifica, exfolia e hidrata en profundidad para una textura renovada y suave.",
        protocol: [
          "Limpieza profunda + exfoliación.",
          "Extracción y asepsia con alta frecuencia.",
          "Mascarilla purificante + hidratación intensiva.",
          "Resultado: textura sedosa y poros refinados.",
        ],
      },
      {
        id: "ultrasonido-terapeutico",
        name: "Ultrasonido Terapéutico",
        tagline: "Tecnología sónica para una transformación profunda.",
        description:
          "Utiliza ondas acústicas de alta frecuencia que penetran en las capas más profundas del tejido, generando un micromasaje celular que activa la circulación, rompe fibrosis y mejora la permeabilidad celular para una absorción máxima de principios activos. Herramienta de vanguardia en remodelación corporal, tratamiento de celulitis y recuperación muscular post-esfuerzo.",
        benefits: [
          "Desintegración de fibrosis y tejido cicatricial.",
          "Potenciación de activos tópicos por fonoforesis.",
          "Reducción de inflamación y dolor localizado.",
          "Mejora visible de la textura y elasticidad cutánea.",
        ],
        ideal:
          "Celulitis, fibrosis, dolor muscular y reafirmación. Ideal como complemento post-quirúrgico. Sin dolor y sin tiempo de recuperación.",
      },
      {
        id: "gimnasia-pasiva",
        name: "Gimnasia Pasiva / Electroestimulación",
        tagline: "Tonificación muscular sin esfuerzo.",
        description:
          "Tratamiento corporal no invasivo que utiliza impulsos eléctricos de baja intensidad para estimular los músculos, ayudando a tonificar, reafirmar y mejorar la apariencia de la piel sin necesidad de ejercicio físico. Ideal para abdomen, glúteos, piernas y brazos. Favorece la circulación, mejora la recuperación muscular, disminuye la tensión y contribuye a la reducción de medidas.",
        benefits: [
          "Tonificación muscular.",
          "Mejora de la circulación.",
          "Reducción de flacidez.",
          "Apoyo en el moldeado corporal.",
          "Sensación relajante.",
        ],
      },
      {
        id: "piernas-cansadas",
        name: "Piernas Cansadas",
        tagline: "Alivio, ligereza y descongestión profunda.",
        description:
          "Tratamiento enfocado en aliviar la pesadez, mejorar la circulación y desinflamar las piernas. Ideal para personas con cansancio, retención de líquidos o largas jornadas de pie o sentadas. Incluye higienización, exfoliación, activación circulatoria, drenaje linfático y aparatología especializada. Concluye con hidratación, amasamientos, masaje de penetración y sellado descongestivo con efecto frío.",
        benefits: [
          "Disminuye la sensación de pesadez.",
          "Mejora la circulación.",
          "Reduce inflamación y retención de líquidos.",
          "Apoyo en moldeado corporal.",
          "Sensación profundamente relajante.",
        ],
        duration: "40-60 minutos.",
        sessions: "Frecuencia recomendada: 1-2 veces por semana.",
      },
    ],
  },
  {
    id: "masajes",
    name: "Masajes Terapéuticos",
    subtitle: "Bienestar, equilibrio y restauración profunda.",
    image: "/images/category-masajes.jpg",
    services: [
      {
        id: "masaje-relajante-cuerpo-completo",
        name: "Masaje Relajante — Cuerpo Completo",
        tagline: "Un viaje sensorial hacia el equilibrio total.",
        description:
          "Protocolo holístico de relajación profunda que abarca todo el cuerpo, desde la nuca hasta los pies. Utilizando técnicas suecas y de effleurage, liberamos la tensión muscular acumulada, reactivamos la circulación y devolvemos al organismo su estado natural de equilibrio y armonía.",
        benefits: [
          "Libera tensión y contracturas musculares.",
          "Mejora la calidad del sueño y reduce el estrés.",
          "Activa el drenaje linfático y la circulación.",
        ],
        duration: "60 minutos de bienestar puro.",
      },
      {
        id: "masaje-relajante-espalda",
        name: "Masaje Relajante — Espalda",
        tagline: "Liberación focal de tensión.",
        description:
          "Sesión concentrada en la zona dorsal, hombros y cervicales — las regiones más afectadas por el estrés crónico y la postura prolongada. Combina técnicas de presión profunda y amasamiento para una liberación muscular inmediata y duradera.",
        benefits: [
          "Presión profunda en nudos y contracturas.",
          "Técnicas de estiramiento cervical.",
          "Aceites esenciales de alta gama.",
        ],
        duration: "30 minutos.",
      },
      {
        id: "masaje-piedras-calientes",
        name: "Masaje con Piedras Calientes",
        tagline: "Ritual termoterapéutico de excepción.",
        description:
          "Piedras volcánicas de basalto calentadas a temperatura controlada son deslizadas y colocadas estratégicamente sobre el cuerpo. El calor profundo penetra en los tejidos, descontracturando músculos, activando la circulación e induciendo un estado de calma neurológica incomparable.",
        benefits: [
          "Termoterapia volcánica profunda.",
          "Descontractura muscular intensiva.",
          "Equilibrio del sistema nervioso.",
        ],
        duration: "60 minutos.",
      },
    ],
  },
  {
    id: "alta-especialidad",
    name: "Procedimientos de Alta Especialidad",
    subtitle: "Precisión y resultados.",
    image: "/images/category-alta-especialidad.jpg",
    services: [
      {
        id: "retiro-verrugas",
        name: "Retiro de Verrugas, Lunares y Mezquinos",
        tagline: "Eliminación segura y definitiva de lesiones benignas.",
        description:
          "Tratamiento estético no invasivo que utiliza energía de plasma para eliminar de forma precisa, segura y controlada lesiones benignas como verrugas, lunares superficiales y mezquinos. Cada procedimiento es precedido por una valoración para garantizar un protocolo seguro, minimizando riesgos y optimizando la cicatrización.",
        benefits: [
          "Valoración previa obligatoria.",
          "Procedimiento mínimamente invasivo.",
          "Cicatrización rápida y segura.",
          "Resultados definitivos en una sola sesión.",
        ],
      },
      {
        id: "retiro-tatuajes",
        name: "Retiro de Tatuajes",
        tagline: "Desvanecimiento progresivo con tecnología láser.",
        description:
          "Tecnología láser de pulso corto que fragmenta los pigmentos del tatuaje en partículas microscópicas que el sistema inmunológico elimina de forma natural. Proceso progresivo y personalizado según el tipo de tinta, antigüedad y ubicación, garantizando el menor daño posible a los tejidos circundantes.",
        benefits: [
          "Valoración colorimétrica previa.",
          "Protocolo adaptado a cada tipo de tinta.",
          "Mínimo daño dérmico colateral.",
        ],
        sessions: "4 a 10+ sesiones según complejidad.",
      },
      {
        id: "depilacion-laser-tri-diodo",
        name: "Depilación Láser Tri-Diodo",
        tagline: "Libertad definitiva de todo tipo de vello en cualquier fototipo.",
        description:
          "Tratamiento avanzado y eficaz para la eliminación progresiva del vello no deseado. El sistema Tri-Diodo combina tres longitudes de onda simultáneas para actuar sobre diferentes profundidades del folículo piloso y distintos fototipos de piel. Esta tecnología triplica la eficacia frente a sistemas convencionales, logrando resultados más completos para toda zona del cuerpo.",
        benefits: [
          "Tratamiento indoloro con sistema de enfriamiento.",
          "Apto para diferentes fototipos.",
          "Tratamiento rápido y seguro.",
          "Disminuye foliculitis e irritación.",
        ],
      },
    ],
  },
];

export const allServices: Service[] = categories.flatMap((c) => c.services);
