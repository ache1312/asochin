// Generated for 17-slide ASOCHIN 2026 deck (Option A: sober scientific script + Option C: quick scannable cues, EN & ES)
window.DECK_NOTES = {
  "s-title": {
    "summary": {
      "en": "FlowCV integrates high-dimensional flow cytometry from raw spectral files to linked figures in one open academic platform.",
      "es": "FlowCV integra la citometría de alta dimensión desde archivos espectrales crudos hasta figuras vinculadas en una plataforma académica abierta."
    },
    "en": [
      "Good afternoon, everyone. I am Sergio Hernández from the Immunoncology Laboratory at Fundación Ciencia & Vida and Universidad San Sebastián.\n\nToday I will present FlowCV, an open platform we developed to run high-dimensional flow cytometry analysis end to end, keeping raw data, analytical decisions, and publication figures connected."
    ],
    "es": [
      "Buenas tardes a todos. Soy Sergio Hernández, del Laboratorio de Inmunooncología de Fundación Ciencia & Vida y la Universidad San Sebastián.\n\nHoy presentaré FlowCV, una plataforma abierta que desarrollamos para analizar citometría de flujo de alta dimensión de principio a fin, manteniendo conectados los datos crudos, las decisiones analíticas y las figuras."
    ],
    "cues": {
      "en": [
        {
          "show": "Title slide · Immunoncology Lab (FCV / USS)",
          "point": "Introduce FlowCV: open end-to-end platform linking raw spectral data, decisions, and figures.",
          "bridge": "To explain why we built it, let's start with what spectral cytometry actually measures."
        }
      ],
      "es": [
        {
          "show": "Portada · Lab Inmunooncología (FCV / USS)",
          "point": "Presentar FlowCV: plataforma abierta que conecta datos espectrales, decisiones y figuras.",
          "bridge": "To explain why we built it, let's start with what spectral cytometry actually measures."
        }
      ]
    }
  },
  "s-spec": {
    "summary": {
      "en": "Spectral unmixing decomposes a 64-detector mixed signal into one intensity per marker; expanding panels shifts the bottleneck to analysis.",
      "es": "El unmixing espectral descompone la señal mezclada de 64 detectores en una intensidad por marcador; ampliar paneles traslada el cuello de botella al análisis."
    },
    "en": [
      "Spectral flow cytometry increases the number of markers measured per cell by recording the complete emission spectrum.\n\nHere we show one real T cell from a human renal tumor measured across sixty-four detectors. The instrument records a single combined fluorescence curve.",
      "Using single-stain controls, we obtain the pure reference spectrum of each fluorophore in the panel. In this study we have eighteen reference signatures plus cellular autofluorescence.",
      "Spectral unmixing resolves that combined spectrum mathematically into one intensity value per fluorophore. On the right, this cell resolves as a CD8, CD69, PD-1, TIM-3, and CD39 positive tumor-resident exhausted T cell.",
      "This allows larger panels in a single tube while modeling autofluorescence directly. FlowCV supports conventional flow cytometry as well, though today we focus on spectral data.",
      "Measuring more parameters per cell shifts the bottleneck from acquisition to data analysis, creating three main challenges: phenotypic complexity, high-volume data reuse, and method integration."
    ],
    "es": [
      "La citometría espectral amplía el número de marcadores medidos por célula al registrar el espectro completo de emisión.\n\nAquí mostramos una célula T real de un tumor renal humano medida en sesenta y cuatro detectores. El equipo registra una sola curva combinada de fluorescencia.",
      "Mediante controles de tinción individual obtenemos la firma espectral pura de cada fluoróforo del panel. En este estudio tenemos dieciocho firmas de referencia más la autofluorescencia celular.",
      "El unmixing espectral resuelve matemáticamente esa curva en un valor de intensidad por fluoróforo. A la derecha, esta célula se identifica como una CD8 residente agotada positiva para CD69, PD-1, TIM-3 y CD39.",
      "Esto permite paneles más amplios en un solo tubo y modelar la autofluorescencia directamente. FlowCV también soporta citometría convencional, aunque hoy nos enfocaremos en espectral.",
      "Medir más parámetros por célula traslada el cuello de botella desde la adquisición hacia el análisis, generando tres desafíos principales: complejidad fenotípica, volumen y reutilización de datos, e integración de métodos."
    ],
    "cues": {
      "en": [
        {
          "show": "1 real ccRCC tumor T cell across 64 detectors",
          "point": "The cytometer records one mixed fluorescence curve, not isolated marker channels."
        },
        {
          "show": "Single-stain reference fingerprints below",
          "point": "18 pure dye signatures + cellular autofluorescence."
        },
        {
          "show": "Decomposed spectrum + marker bar chart on right",
          "point": "Unmixing assigns one value per marker: CD8+ CD69+ PD-1+ TIM-3+ CD39+ resident exhausted T cell."
        },
        {
          "show": "Spectral summary card",
          "point": "More markers per tube + explicit autofluorescence. FlowCV also supports conventional panels."
        },
        {
          "show": "Three analytical challenges box",
          "point": "Bottleneck shifts to analysis: 1) complexity, 2) data volume & reuse, 3) method integration.",
          "bridge": "Let's examine the first challenge: phenotypic complexity."
        }
      ],
      "es": [
        {
          "show": "1 célula T real de tumor renal en 64 detectores",
          "point": "El equipo registra una curva mezclada, no señales separadas por anticuerpo."
        },
        {
          "show": "Huellas espectrales single-stain abajo",
          "point": "18 firmas puras de fluoróforos + autofluorescencia celular."
        },
        {
          "show": "Espectro descompuesto + barras a la derecha",
          "point": "Un valor por marcador: célula CD8+ CD69+ PD-1+ TIM-3+ CD39+ residente agotada."
        },
        {
          "show": "Resumen de citometría espectral",
          "point": "Más marcadores por tubo + autofluorescencia explícita. FlowCV también soporta convencional."
        },
        {
          "show": "Caja de tres desafíos analíticos",
          "point": "Cuello de botella pasa al análisis: 1) complejidad, 2) volumen y reúso, 3) integración.",
          "bridge": "Let's examine the first challenge: phenotypic complexity."
        }
      ]
    }
  },
  "s-dims": {
    "summary": {
      "en": "17 markers already create 136 2D plots and 50 markers create 1,225, making manual 2D inspection blind to most of the panel.",
      "es": "17 marcadores ya generan 136 gráficos 2D y 50 marcadores generan 1.225, dejando casi todo el panel fuera de la inspección manual 2D."
    },
    "en": [
      "The first challenge is phenotypic complexity.\n\nHere we plot all seventeen markers from one unmixed and compensated renal tumor sample in pairwise 2D views. That already generates one hundred thirty-six plots, which cannot be inspected manually. In practice, manual gating covers only three to six marker pairs, leaving over ninety-five percent of combinations unexamined.",
      "As cytometry panels expanded from one or two markers in the nineteen seventies to fifty markers in recent spectral panels such as OMIP-102, the number of pairwise 2D plots grows quadratically to one thousand two hundred twenty-five views per sample. Our entire seventeen-marker panel represents only eleven percent of that matrix.",
      "Consequently, we collect rich single-cell data, but sequential 2D plots only test the few marker combinations we already expect. Exploring the full panel objectively requires multidimensional methods."
    ],
    "es": [
      "El primer desafío es la complejidad fenotípica.\n\nAquí graficamos de a pares los diecisiete marcadores de una sola muestra de tumor renal ya compensada. Esto genera ciento treinta y seis gráficos 2D que no pueden revisarse manualmente. En la práctica, el gating manual revisa solo entre tres y seis pares, dejando más del noventa y cinco por ciento de las combinaciones sin explorar.",
      "A medida que los paneles pasaron de uno o dos marcadores en los años setenta a cincuenta marcadores en paneles espectrales recientes como OMIP-102, los gráficos 2D crecen cuadráticamente hasta mil doscientos veinticinco vistas por muestra. Todo nuestro panel de diecisiete marcadores equivale apenas al once por ciento de esa matriz.",
      "En consecuencia, generamos datos muy ricos, pero los gráficos 2D secuenciales solo prueban las pocas combinaciones que ya anticipábamos. Explorar el panel completo de forma objetiva requiere análisis multidimensional."
    ],
    "cues": {
      "en": [
        {
          "show": "17-marker pairwise matrix (1 real ccRCC tumor)",
          "point": "17 markers = 136 2D plots; manual gating checks only 3 to 6 pairs (>95% unseen)."
        },
        {
          "show": "50-marker matrix (OMIP-102)",
          "point": "Scales quadratically to 1,225 plots per sample; our 17-marker panel is only 11% of this grid."
        },
        {
          "show": "Takeaway card",
          "point": "2D sequential gating only confirms expected hypotheses; we need multidimensional analysis.",
          "bridge": "The second challenge is data volume and long-term reuse."
        }
      ],
      "es": [
        {
          "show": "Matriz 17 marcadores (1 tumor ccRCC real)",
          "point": "17 marcadores = 136 gráficos 2D; gating manual mira ~3 a 6 pares (>95% sin ver)."
        },
        {
          "show": "Matriz 50 marcadores (OMIP-102)",
          "point": "Escala cuadráticamente a 1.225 gráficos; nuestro panel de 17 es solo el 11%."
        },
        {
          "show": "Tarjeta conclusión",
          "point": "Gating 2D solo prueba la hipótesis inicial; se requiere análisis multidimensional.",
          "bridge": "The second challenge is data volume and long-term reuse."
        }
      ]
    }
  },
  "s-gold": {
    "summary": {
      "en": "Raw .fcs files omit 5 high-dimensional analytical layers (unmixing, scaling, gates, clustering parameters, annotations); preserving them is essential for audit, handover, and large-scale reuse.",
      "es": "Los archivos .fcs omiten 5 capas analíticas clave (unmixing, escalado, gates, parámetros de clustering y anotaciones); conservarlas es indispensable para auditar, traspasar y reutilizar cohortes."
    },
    "en": [
      "The second analytical challenge is data volume, reproducibility, and reuse.\n\nA single study has twelve files, a thesis accumulates hundreds, and one active laboratory easily exceeds fourteen thousand FCS files and four billion cells over ten years. Yet an FCS file on disk stores only raw detector numbers. It omits five essential analytical layers: the spectral unmixing and autofluorescence matrix, scaling cofactors, the gating hierarchy, multidimensional parameters for batch correction, UMAP, and FlowSOM, and the biological and clinical annotations.",
      "When those five layers are scattered across separate tools, everyday laboratory work breaks down: re-checking one marker for a reviewer a year later fails, new students inherit folders of raw files after a thesis finishes, and pooling two cohorts requires reconstructing preprocessing from scratch. At the same time, copying raw FCS files across multiple programs increases storage pressure, which already forced FlowRepository to temporarily suspend new uploads.",
      "Conversely, projects like 10,000 Immunomes show what becomes possible when published cohorts are reanalyzed together across millions of cells with no new wet-lab experiments. Achieving that level of reuse requires keeping raw FCS files, FlowJo workspaces, and all five analytical layers linked inside one reproducible workspace."
    ],
    "es": [
      "El segundo desafío analítico es el volumen de datos, la reproducibilidad y la reutilización.\n\nUn estudio tiene doce archivos, una tesis acumula cientos, y un laboratorio activo supera fácilmente catorce mil archivos FCS y cuatro mil millones de células en diez años. Sin embargo, el archivo FCS en disco guarda solo intensidades crudas y omite cinco capas analíticas esenciales: la matriz de unmixing y autofluorescencia, los cofactores de escalado, la jerarquía de gates, los parámetros multidimensionales de batch, UMAP y FlowSOM, y las anotaciones biológicas y clínicas.",
      "Cuando esas cinco capas quedan dispersas en programas distintos, el trabajo diario del laboratorio se quiebra: revisar un marcador para un revisor un año después falla, al terminar una tesis el siguiente estudiante hereda carpetas de FCS sueltos y combinar cohortes exige rehacer todo el preprocesamiento. Además, duplicar FCS entre programas agrava la presión de almacenamiento que ya llevó a FlowRepository a suspender temporalmente nuevas cargas.",
      "En contraste, proyectos como 10,000 Immunomes demuestran que es posible reanalizar cohortes publicadas juntas sobre millones de células sin nuevos experimentos, siempre que los archivos FCS, workspaces y las cinco capas de contexto permanezcan vinculados en un solo espacio reproducible."
    ],
    "cues": {
      "en": [
        {
          "show": "5 missing layers (left) + lab scale ladder (right)",
          "point": "1 study (12 FCS) -> 1 thesis (~300) -> 1 lab 10 yrs (~14k FCS, ~4B cells). Raw .fcs omits 5 layers: unmixing/AF, cofactors, .wsp gates, high-D params, annotations."
        },
        {
          "show": "3 lab failure cards (bottom-left) + FlowRepository (mid-right)",
          "point": "Breaks reviewer checks, student handovers, and pooling cohorts; duplicating FCS across tools worsens storage limits (FlowRepository upload pause)."
        },
        {
          "show": "10,000 Immunomes card (bottom-right)",
          "point": "Cross-study reanalysis with zero new experiments only works when .fcs, .wsp, and all 5 context layers stay bound together.",
          "bridge": "Keeping those five layers connected is difficult when analysis is split across tools, which is our third challenge."
        }
      ],
      "es": [
        {
          "show": "5 capas ausentes (izq) + escala de laboratorio (der)",
          "point": "1 estudio (12 FCS) -> 1 tesis (~300) -> 1 lab 10 años (~14 mil FCS, ~4B células). El .fcs omite 5 capas: unmixing/AF, cofactores, gates .wsp, parámetros high-D y anotaciones."
        },
        {
          "show": "3 quiebres de lab (abajo izq) + FlowRepository (der)",
          "point": "Falla al responder revisores, heredar tesis o juntar cohortes; duplicar FCS agrava límites de almacenamiento (pausa en FlowRepository)."
        },
        {
          "show": "Tarjeta 10,000 Immunomes (abajo der)",
          "point": "Reanalizar millones de células sin nuevos experimentos exige conservar .fcs, .wsp y las 5 capas en un solo workspace reproducible.",
          "bridge": "Keeping those five layers connected is difficult when analysis is split across tools, which is our third challenge."
        }
      ]
    }
  },
  "s-gap": {
    "summary": {
      "en": "Splitting analysis across paid licenses or disconnected scripts breaks traceability; FlowCV unifies the workflow free for academia.",
      "es": "Dividir el análisis entre licencias pagas o scripts desconectados rompe la trazabilidad; FlowCV unifica el flujo gratis para la academia."
    },
    "en": [
      "The third challenge is method integration.\n\nIn our original study, spectral unmixing was performed in SpectroFlo, gating in FlowJo, and UMAP and FlowSOM in OMIQ. This requires transferring files between programs and maintaining two or three annual commercial licenses.",
      "Open-source tools cover each individual step, such as Honeychrome or AutoSpectral for unmixing, flowCore or FlowKit for gating, and CATALYST or FlowSOM for clustering. However, connecting them requires programming expertise and ongoing script maintenance.",
      "In both routes, statistics and publication figures usually move to an additional tool such as GraphPad Prism, Excel, ggplot2, or matplotlib. Exporting summary tables separates the final figure from the cells and analytical decisions behind it.",
      "FlowCV was designed to close this gap: one open graphical workflow, free for academia, connecting FCS and FlowJo workspace import, spectral unmixing, gating, clustering, statistics, and linked figures."
    ],
    "es": [
      "El tercer desafío es la integración de métodos.\n\nEn nuestro estudio original, el unmixing espectral se hizo en SpectroFlo, el gating en FlowJo, y UMAP con FlowSOM en OMIQ. Esto implica mover archivos entre programas y sostener dos o tres licencias comerciales anuales.",
      "Existen herramientas abiertas para cada etapa, como Honeychrome o AutoSpectral para unmixing, flowCore o FlowKit para gating, y CATALYST o FlowSOM para clustering. Sin embargo, conectarlas exige programar y mantener scripts.",
      "En ambas rutas, la estadística y las figuras suelen pasar a otro software como GraphPad Prism, Excel, ggplot2 o matplotlib. Exportar tablas de conteo separa la figura final de las células y decisiones previas.",
      "FlowCV fue diseñado para cerrar esa brecha: un flujo gráfico abierto y gratuito para la academia que conecta importación de FCS y workspaces de FlowJo, unmixing, gating, clustering, estadística y figuras vinculadas."
    ],
    "cues": {
      "en": [
        {
          "show": "Top row: original commercial route",
          "point": "SpectroFlo -> FlowJo -> OMIQ: file handoffs and 2 to 3 paid licenses per lab."
        },
        {
          "show": "Middle row: open-source route",
          "point": "Honeychrome -> flowCore/FlowKit -> CATALYST/FlowSOM: free, but requires coding and maintenance."
        },
        {
          "show": "Exit box: GraphPad Prism / Excel / scripts",
          "point": "Exporting count tables for stats and figures breaks the direct link back to cells."
        },
        {
          "show": "Bottom row: FlowCV ($0 for academia)",
          "point": "One open graphical workflow from .fcs and .wsp through unmixing, clustering, stats, and linked figures.",
          "bridge": "Let's evaluate this workflow on a real cancer immunology cohort from our laboratory."
        }
      ],
      "es": [
        {
          "show": "Fila superior: ruta comercial original",
          "point": "SpectroFlo -> FlowJo -> OMIQ: traspaso de archivos y 2 a 3 licencias pagas por laboratorio."
        },
        {
          "show": "Fila media: ruta open-source",
          "point": "Honeychrome -> flowCore/FlowKit -> CATALYST/FlowSOM: gratis, pero requiere programar y mantener scripts."
        },
        {
          "show": "Caja de salida: Prism / Excel / scripts",
          "point": "Exportar tablas para estadística y figuras rompe el vínculo directo con las células."
        },
        {
          "show": "Fila inferior: FlowCV ($0 academia)",
          "point": "Un solo flujo gráfico abierto desde .fcs y .wsp hasta unmixing, clustering, estadística y figuras.",
          "bridge": "Let's evaluate this workflow on a real cancer immunology cohort from our laboratory."
        }
      ]
    }
  },
  "s-rcc": {
    "summary": {
      "en": "Test cohort: 6 ccRCC patients with paired blood and tumor (12 samples, ~138,000 T cells, 17 markers), originally analyzed across SpectroFlo, FlowJo, and OMIQ.",
      "es": "Cohorte de prueba: 6 pacientes ccRCC con sangre y tumor pareados (12 muestras, ~138 mil células T, 17 marcadores), analizados originalmente en SpectroFlo, FlowJo y OMIQ."
    },
    "en": [
      "We tested FlowCV on a human clear cell renal cell carcinoma cohort from our laboratory.\n\nSix patients contributed paired peripheral blood and tumor samples at surgery, yielding twelve samples and nearly one hundred forty thousand T cells while preserving each patient as the paired biological unit.",
      "Our seventeen-marker spectral panel characterizes T-cell lineage, memory, tissue residence, exhaustion, regulation, cytotoxicity, and proliferation across T-cell subsets.",
      "The experimental work and original 2025 analysis were led by Catalina Bustamante using surgical samples from Hospital Barros Luco Trudeau, acquired on a Cytek Aurora and analyzed across SpectroFlo, FlowJo, and OMIQ."
    ],
    "es": [
      "Evaluamos FlowCV en una cohorte humana de carcinoma renal de células claras de nuestro laboratorio.\n\nSeis pacientes aportaron sangre periférica y tumor pareados en cirugía, dando doce muestras y casi ciento cuarenta mil células T, manteniendo a cada paciente como unidad biológica pareada.",
      "Nuestro panel espectral de diecisiete marcadores caracteriza linaje, memoria, residencia tisular, agotamiento, regulación, citotoxicidad y proliferación en distintos subtipos de células T.",
      "El trabajo experimental y el análisis original de 2025 fueron liderados por Catalina Bustamante con muestras quirúrgicas del Hospital Barros Luco Trudeau, adquiridas en un Cytek Aurora y analizadas en SpectroFlo, FlowJo y OMIQ."
    ],
    "cues": {
      "en": [
        {
          "show": "Paired study schematic (left)",
          "point": "6 ccRCC patients, paired blood + tumor = 12 samples, ~138,000 T cells."
        },
        {
          "show": "17-marker panel schematic (center)",
          "point": "Lineage, memory, tissue residence, exhaustion, regulation, cytotoxicity, proliferation."
        },
        {
          "show": "2025 analysis track (right) + Hospital Barros Luco",
          "point": "Experimental work & 2025 analysis by Catalina Bustamante: Cytek Aurora -> SpectroFlo -> FlowJo -> OMIQ.",
          "bridge": "Let's open this cohort inside FlowCV."
        }
      ],
      "es": [
        {
          "show": "Esquema pareado (izq)",
          "point": "6 pacientes ccRCC, sangre + tumor pareados = 12 muestras, ~138 mil células T."
        },
        {
          "show": "Esquema panel 17 marcadores (centro)",
          "point": "Linaje, memoria, residencia, agotamiento, regulación, citotoxicidad y proliferación."
        },
        {
          "show": "Flujo 2025 (der) + Hospital Barros Luco",
          "point": "Trabajo experimental y análisis 2025 por Catalina Bustamante: Aurora -> SpectroFlo -> FlowJo -> OMIQ.",
          "bridge": "Let's open this cohort inside FlowCV."
        }
      ]
    }
  },
  "s-workflow": {
    "summary": {
      "en": "FlowCV connects raw .fcs or FlowJo .wsp files, unmixing, scaling, batch correction, clustering, and figures in one graph.",
      "es": "FlowCV conecta archivos .fcs o .wsp de FlowJo, unmixing, escalado, corrección de batch, clustering y figuras en un solo grafo."
    },
    "en": [
      "Here is the complete renal cancer workflow loaded inside FlowCV.\n\nUsers can import raw FCS files directly or load existing FlowJo workspaces. All eight analytical modules live on one connected canvas without manual file exports between steps.",
      "Upstream, spectral unmixing, arcsinh scaling, and batch correction are explicit modules that record every chosen method and parameter on the graph.",
      "Downstream, UMAP embedding, FlowSOM clustering, population review, and Figure Studio remain linked directly to those upstream decisions."
    ],
    "es": [
      "Aquí vemos el workflow completo del estudio renal cargado en FlowCV.\n\nSe pueden importar archivos FCS crudos directamente o cargar workspaces existentes de FlowJo. Los ocho módulos analíticos viven en un solo lienzo conectado sin exportar archivos entre pasos.",
      "Aguas arriba, el unmixing espectral, el escalado arcsinh y la corrección de batch operan como módulos explícitos que registran cada método y parámetro en el grafo.",
      "Aguas abajo, UMAP, FlowSOM, la revisión de poblaciones y Figure Studio permanecen vinculados directamente a esas decisiones previas."
    ],
    "cues": {
      "en": [
        {
          "show": "Full 8-module workflow canvas",
          "point": "Starts from raw .fcs or FlowJo .wsp; all stages linked with no manual re-exporting."
        },
        {
          "show": "Upstream zoom: Unmixing, Scaling, Batch",
          "point": "Every method and parameter is recorded explicitly on the graph."
        },
        {
          "show": "Downstream zoom: UMAP, FlowSOM, Review, Figures",
          "point": "Outputs stay traceable to upstream inputs.",
          "bridge": "Let's inspect the two preprocessing modules in detail: first spectral unmixing, then batch correction."
        }
      ],
      "es": [
        {
          "show": "Canvas con los 8 módulos conectados",
          "point": "Parte desde .fcs crudos o .wsp de FlowJo; sin re-exportar entre etapas."
        },
        {
          "show": "Zoom aguas arriba: Unmixing, Scaling, Batch",
          "point": "Cada método y parámetro queda registrado explícitamente en el grafo."
        },
        {
          "show": "Zoom aguas abajo: UMAP, FlowSOM, Review, Figures",
          "point": "Las salidas permanecen enlazadas a las decisiones previas.",
          "bridge": "Let's inspect the two preprocessing modules in detail: first spectral unmixing, then batch correction."
        }
      ]
    }
  },
  "s-unmixing": {
    "summary": {
      "en": "Spectral Unmixing Studio offers 2 validated methods, full 64-detector signature QC, and clean CD45RO vs CX3CR1 separation across 3 ccRCC patients.",
      "es": "Spectral Unmixing Studio ofrece 2 métodos validados, control de firmas en 64 detectores y separación limpia de CD45RO vs CX3CR1 en 3 pacientes reales."
    },
    "en": [
      "Inside the Spectral Unmixing Studio, the interface is focused on two validated methods: FlowCV reference windows with median estimation, which we evaluated on all twelve ccRCC samples, and Honeychrome reference. All sixty-four Cytek Aurora detectors, single-stain controls, and autofluorescence extraction are configured in one reproducible module.",
      "Before applying the unmixing matrix, the diagnostics panel validates the reference signatures across all sixty-four detectors, displaying the normalized reference spectra alongside the cosine similarity matrix. In this panel, zero channels require review and zero dye pairs are critically similar.",
      "Here we show the before-and-after result for CD45RO versus CX3CR1 across three independent ccRCC patients. In the raw detectors V13-A and V15-A, all three patients show strong forty-five-degree spillover. After FlowCV unmixing, both markers resolve into clean orthogonal populations in every patient."
    ],
    "es": [
      "En el Spectral Unmixing Studio enfocamos la interfaz en dos métodos validados: ventanas de referencia por mediana de FlowCV, evaluado en las doce muestras de ccRCC, y Honeychrome de referencia. Los sesenta y cuatro detectores del Cytek Aurora, los controles single-stain y la extracción de autofluorescencia se configuran en un solo módulo reproducible.",
      "Antes de aplicar la matriz, el panel de diagnóstico valida las firmas de referencia en los sesenta y cuatro detectores, mostrando el overlay de espectros normalizados junto con la matriz de similitud coseno. En este panel hay cero canales por revisar y cero pares críticamente similares.",
      "Aquí mostramos el antes y después de CD45RO frente a CX3CR1 en tres pacientes independientes de la cohorte renal. En los detectores crudos V13-A y V15-A, los tres pacientes muestran un fuerte spillover a cuarenta y cinco grados. Tras el unmixing de FlowCV, ambos marcadores se resuelven en poblaciones ortogonales limpias en todos los pacientes."
    ],
    "cues": {
      "en": [
        {
          "show": "Spectral Unmixing Studio screen (Method)",
          "point": "2 focused methods: FlowCV reference windows (median, evaluated here) + Honeychrome; 64 Aurora detectors + AF."
        },
        {
          "show": "Result diagnostics: spectra overlay + similarity matrix",
          "point": "Pre-unmixing QC across all 64 detectors: 0 outputs to review, 0 very similar pairs."
        },
        {
          "show": "Before vs After (P1, P2, P3)",
          "point": "45-degree raw spillover (V13-A vs V15-A) resolves into crisp orthogonal CD45RO vs CX3CR1 in all 3 patients.",
          "bridge": "With clean unmixed channels ready, let's look at batch correction and parallel workflow branching."
        }
      ],
      "es": [
        {
          "show": "Pantalla Spectral Unmixing Studio (Method)",
          "point": "2 métodos enfocados: FlowCV reference windows (mediana, evaluado aquí) + Honeychrome; 64 detectores + AF."
        },
        {
          "show": "Diagnósticos Result: overlay + matriz similitud",
          "point": "QC en los 64 detectores antes de aplicar: 0 canales por revisar, 0 pares muy similares."
        },
        {
          "show": "Antes vs Después (P1, P2, P3)",
          "point": "Spillover crudo a 45° (V13-A vs V15-A) pasa a CD45RO vs CX3CR1 ortogonales en los 3 pacientes.",
          "bridge": "With clean unmixed channels ready, let's look at batch correction and parallel workflow branching."
        }
      ]
    }
  },
  "s-batch": {
    "summary": {
      "en": "One workflow grows linearly and branches across 6 batch, 8 embedding, and 4 clustering methods without duplicating files, replicating our 2025 OMIQ CD8 analysis (12/12 populations, r = 0.999).",
      "es": "Un solo workflow crece linealmente y se ramifica en 6 batch, 8 embedding y 4 clustering sin duplicar archivos, replicando nuestro análisis OMIQ 2025 (12/12 poblaciones CD8, r = 0,999)."
    },
    "en": [
      "Next is batch correction and parallel method comparison. In FlowCV, a workflow grows linearly from left to right and branches in parallel from one shared scaled input, without duplicating FCS files.\n\nFrom the modules panel on the right, users can combine six batch correction methods, eight embedding algorithms, and four clustering methods. Here we branched MNN, CyCombine, and Harmony side by side, each continuing into UMAP and FlowSOM.",
      "Here we compare both approaches directly on the tumor CD8 T cells. On the left, we started from raw FCS files and ran the complete pipeline inside FlowCV. On the right is our 2025 analysis using SpectroFlo, FlowJo, and OMIQ, plotted with the same twelve-population legend.\n\nBoth workflows recover all twelve populations across nearly thirty-seven thousand cells, with a correlation of zero point nine nine nine for both fourteen-marker profiles and population frequencies, a median difference of zero point four percentage points, and concordance in all six patients."
    ],
    "es": [
      "A continuación vemos corrección de batch y comparación paralela de métodos. En FlowCV, el workflow crece linealmente de izquierda a derecha y abre ramas paralelas desde una sola entrada escalada, sin duplicar archivos FCS.\n\nDesde el panel de módulos a la derecha se pueden combinar seis métodos de corrección de batch, ocho algoritmos de embedding y cuatro métodos de clustering. Aquí ramificamos MNN, CyCombine y Harmony en paralelo, avanzando cada uno hacia UMAP y FlowSOM.",
      "Aquí comparamos ambos enfoques directamente sobre las células T CD8 tumorales. A la izquierda, partimos desde archivos FCS crudos y ejecutamos todo el pipeline en FlowCV. A la derecha está nuestro análisis de 2025 en SpectroFlo, FlowJo y OMIQ, con la misma leyenda de doce poblaciones.\n\nAmbos flujos recuperan las doce poblaciones en casi treinta y siete mil células, con correlación cero coma nueve nueve nueve tanto en perfiles de catorce marcadores como en frecuencias, diferencia mediana de cero coma cuatro puntos porcentuales y concordancia en los seis pacientes."
    ],
    "cues": {
      "en": [
        {
          "show": "Linear + branching workflow canvas + Modules panel (right)",
          "point": "1 shared scaled input (0 duplicates) -> 6 Batch, 8 Embedding, 4 Clustering options; MNN, CyCombine, Harmony branched into UMAP + FlowSOM."
        },
        {
          "show": "Side-by-side UMAPs: FlowCV from scratch vs 2025 OMIQ",
          "point": "Same 12-population legend (~37k CD8 cells): 12/12 populations, r = 0.999 (markers & frequencies), median diff 0.4 pp, 6/6 patients.",
          "bridge": "Once the analysis outputs are ready, let's see how Figure Studio turns them into publication plots."
        }
      ],
      "es": [
        {
          "show": "Grafo lineal + ramas (izq) + panel Modules (der)",
          "point": "1 entrada escalada (0 duplicados) -> 6 Batch, 8 Embedding, 4 Clustering; MNN, CyCombine y Harmony hacia UMAP + FlowSOM."
        },
        {
          "show": "UMAPs lado a lado: FlowCV desde cero vs OMIQ 2025",
          "point": "Misma leyenda de 12 poblaciones (~37k células): 12/12 recuperadas, r = 0.999 en marcadores y abundancias, Δ mediana 0.4 pp, 6/6 pacientes.",
          "bridge": "Once the analysis outputs are ready, let's see how Figure Studio turns them into publication plots."
        }
      ]
    }
  },
  "s-figstudio": {
    "summary": {
      "en": "Figure Studio builds 30 cytometry plot types natively, groups panels into synced Compare Groups, auto-permutes across markers or metadata, and exports to SVG, PDF, .pptx, Prism .pzfx, and 3D HTML.",
      "es": "Figure Studio crea 30 tipos de gráficos nativos, agrupa paneles en Compare Groups sincronizados, permuta automáticamente por marcador o metadatos y exporta a SVG, PDF, .pptx, Prism .pzfx y 3D HTML."
    },
    "en": [
      "Once the workflow finishes, Figure Studio builds figures directly from saved results, without exporting tables to external software.\n\nFlowCV supports thirty native cytometry plot types across six families: single-cell density, contour, and 3D UMAPs; expression heatmaps, biological dot plots, histograms, violins, boxplots, and radar plots; stacked bars and paired dumbbells for abundance; plus volcano plots, forest plots, SOM and gating trees, pseudotime curves, and cell-cycle QC.",
      "Rather than formatting each panel individually, users can group plots into synced Compare Groups to keep axes, scales, fonts, and sizes aligned. You can copy exact population color palettes across panels by cluster ID, or automatically permute one plot across every marker, tissue, or patient in a grid.",
      "Every visual parameter remains flexible, from arcsinh or logicle display scales to thresholds, point sizes, and reusable page templates including PDF reports per sample. Figures export directly to SVG, PDF, PowerPoint, GraphPad Prism, and interactive 3D HTML. Because all panels share this structured layout model, we can also style dozens of linked plots together with the Figure assistant."
    ],
    "es": [
      "Una vez completado el análisis, Figure Studio arma las figuras directamente desde los resultados guardados, sin exportar tablas a programas externos.\n\nFlowCV soporta treinta tipos de gráficos nativos en seis familias: densidad, contorno y UMAP 3D; heatmaps, dot plots biológicos, histogramas, violines, boxplots y radar; barras apiladas y dumbbells pareados de abundancia; además de volcano, forest, árboles SOM y de gating, curvas de pseudotiempo y control de ciclo celular.",
      "En lugar de formatear cada panel uno por uno, puedes agrupar gráficos en Compare Groups sincronizados para alinear ejes, escalas, tipografías y tamaños. También puedes copiar paletas exactas por identidad de población entre paneles, o permutar automáticamente un gráfico por cada marcador, tejido o paciente.",
      "Cada parámetro visual es flexible, desde escalas arcsinh o logicle hasta umbrales, tamaños de punto y plantillas reutilizables con reportes PDF por muestra, exportando directo a SVG, PDF, PowerPoint, GraphPad Prism y 3D HTML interactivo. Como todos los paneles comparten este modelo estructurado, ahora podemos formatear decenas de gráficos juntos con el Figure assistant."
    ],
    "cues": {
      "en": [
        {
          "show": "12-plot Figure Studio gallery (left) + 6 families card (right)",
          "point": "30 native plot types: Density, Contour, 3D UMAP, Heatmap, Bio Dot Plot, Violin/Box, Stacked Bar, Dumbbell, Volcano, Forest, SOM/Gating Trees."
        },
        {
          "show": "Blue Compare Group selection frame (4 synced panels)",
          "point": "Group panels to sync axes, fonts, and sizes; copy exact population palettes; auto-permute grids across markers, tissues, or patients."
        },
        {
          "show": "Bottom parameter & export bar + Card 3",
          "point": "Full control (arcsinh/logicle, thresholds, templates, PDF/sample) + export to SVG, PDF, .pptx, Prism .pzfx, 3D HTML.",
          "bridge": "Because every panel shares these structured settings, let's see how the Figure assistant styles linked plots in one step."
        }
      ],
      "es": [
        {
          "show": "Galería de 12 gráficos (izq) + 6 familias (der)",
          "point": "30 tipos nativos: Densidad, Contorno, UMAP 3D, Heatmap, Bio Dot Plot, Violín/Box, Barras, Dumbbell, Volcano, Forest y Árboles SOM/Gating."
        },
        {
          "show": "Marco azul Compare Group (4 paneles sincronizados)",
          "point": "Agrupar gráficos para sincronizar ejes, tamaños y paletas por población; auto-permutar grillas por marcador, tejido o paciente."
        },
        {
          "show": "Barra inferior de parámetros y exportación + Tarjeta 3",
          "point": "Escalas arcsinh/logicle, plantillas, PDF por muestra y exportación a SVG, PDF, .pptx, Prism .pzfx y 3D HTML.",
          "bridge": "Because every panel shares these structured settings, let's see how the Figure assistant styles linked plots in one step."
        }
      ]
    }
  },
  "s-rccsteps": {
    "summary": {
      "en": "Directly solving Challenge 1 (136 manual 2D plots), FlowCV resolves all 17 markers across 138,024 CD4 and CD8 T cells into 10 annotated states and quantifies paired blood-to-tumor shifts.",
      "es": "Resolviendo el Desafío 1 (los 136 gráficos 2D), FlowCV integra los 17 marcadores en las 138.024 células T CD4 y CD8 en 10 poblaciones anotadas y cuantifica los cambios sangre-tumor."
    },
    "en": [
      "This slide directly answers our first analytical challenge: replacing the one hundred thirty-six manual 2D plots we saw earlier with a single joint 17-marker analysis across all one hundred thirty-eight thousand CD4 and CD8 T cells.\n\nOn the left, transformed marker distributions show global shifts between blood and tumor, such as CD69 rising from five to sixty-two percent. Next to it, UMAP and FlowSOM integrate all seventeen markers into one joint map separating CD4 and CD8 compartments across tissues.",
      "In panel three, biological annotation is read directly across ten defining markers simultaneously, resolving five CD8 subsets and five CD4 subsets, including CD8 effector, resident exhausted CD8, and CD4 regulatory T cells.",
      "Finally, panel four quantifies the paired blood-to-tumor shift row by row across all ten populations. Three major shifts stand out immediately: resident exhausted CD8 T cells expand from less than one percent in blood to thirty-three percent in tumor, circulating CD8 effector cells drop from thirty-two to five percent, and within CD4 T cells, regulatory Tregs double from four to eight percent alongside tumor-resident CD4 cells expanding to seventeen percent."
    ],
    "es": [
      "Esta lámina responde directamente al primer desafío analítico: reemplazar los ciento treinta y seis gráficos 2D manuales por un solo análisis conjunto de los diecisiete marcadores sobre las ciento treinta y ocho mil células T CD4 y CD8.\n\nA la izquierda, las distribuciones transformadas muestran cambios globales entre sangre y tumor, como CD69 subiendo de cinco a sesenta y dos por ciento. Junto a ellas, UMAP y FlowSOM integran todos los marcadores en un solo mapa separando CD4 y CD8 por tejido.",
      "En el panel tres, la anotación biológica se lee de forma simultánea en diez marcadores definitorios, resolviendo cinco subtipos CD8 y cinco CD4, incluyendo CD8 efectoras, CD8 residentes agotadas y células T reguladoras CD4.",
      "Finalmente, el panel cuatro cuantifica el cambio pareado sangre-tumor fila por fila en las diez poblaciones. Destacan tres cambios mayores: las CD8 residentes agotadas pasan de menos del uno por ciento en sangre a treinta y tres por ciento en tumor, las CD8 efectoras circulantes bajan de treinta y dos a cinco por ciento, y en CD4 las Treg se duplican de cuatro a ocho por ciento junto a las CD4 residentes que alcanzan diecisiete por ciento."
    ],
    "cues": {
      "en": [
        {
          "show": "Panels 1 + 2: Scale histograms & joint CD4+CD8 UMAP",
          "point": "Answers Challenge 1 (136 2D plots -> 1 joint 17-marker view across all ~138k CD4 & CD8 T cells); CD69 5% -> 62%."
        },
        {
          "show": "Panel 3: 10-marker heatmap (CD8 + CD4 brackets)",
          "point": "Simultaneous annotation of 5 CD8 states (including effector & resident exhausted) + 5 CD4 states (including Treg)."
        },
        {
          "show": "Panel 4: Blood -> Tumor dumbbells + bottom takeaway cards",
          "point": "CD8 resident exhausted <1% -> 33%; CD8 effector 32% -> 5%; CD4 Treg 4% -> 8% (2x) & CD4 resident <1% -> 17%.",
          "bridge": "From this full CD4 and CD8 landscape, let's zoom into CD8 T cells to build a linked publication figure."
        }
      ],
      "es": [
        {
          "show": "Paneles 1 + 2: Escala + UMAP conjunto CD4 y CD8",
          "point": "Responde Desafío 1 (136 gráficos 2D -> 1 vista conjunta 17D de todas las ~138k T CD4+CD8); CD69 5% -> 62%."
        },
        {
          "show": "Panel 3: Heatmap 10 marcadores (CD8 + CD4)",
          "point": "Anotación simultánea de 5 estados CD8 (efectoras, residentes agotadas) + 5 estados CD4 (Treg, residentes)."
        },
        {
          "show": "Panel 4: Cambios sangre -> tumor + tarjetas resumen",
          "point": "CD8 residentes agotadas <1% -> 33%; CD8 efectoras 32% -> 5%; CD4 Treg 4% -> 8% (2x) y CD4 residentes <1% -> 17%.",
          "bridge": "From this full CD4 and CD8 landscape, let's zoom into CD8 T cells to build a linked publication figure."
        }
      ]
    }
  },
  "s-figure": {
    "summary": {
      "en": "Three linked CD8 panels (A, B, C) are assembled directly from saved FlowCV outputs; the Figure assistant styles 21+ plots with diff review without modifying underlying data.",
      "es": "Tres paneles enlazados de CD8 (A, B, C) se arman desde resultados guardados; el Figure assistant formatea 21+ gráficos con revisión previa sin tocar los datos."
    },
    "en": [
      "In Figure Studio, we assemble all three linked CD8 panels on one page directly from saved FlowCV outputs, without exporting tables to external software. Panel A shows the UMAP and sample composition by patient, Panel B shows median marker profiles across phenotypes, and Panel C combines the shared blood and tumor cell map with pooled tissue composition under one legend.",
      "Here we demonstrate the Figure assistant. Users describe visual edits in plain language, such as hiding axis values in Panel C, switching Panel B to the Magma palette, simplifying colorbar labels, or formatting all twenty-one pairwise CD8 scatterplots in one request. Every proposed edit is reviewed in a current-versus-proposed table before being applied.",
      "Importantly, visual formatting never alters any underlying cell, median, or count. All twenty-one plots remain linked to the saved analysis and export directly as PNG, SVG, or PDF."
    ],
    "es": [
      "En Figure Studio armamos los tres paneles vinculados de CD8 en una sola página directamente desde los resultados guardados, sin exportar tablas a otro programa. El panel A muestra el UMAP y la composición por paciente, el panel B los perfiles de expresión por marcador, y el panel C integra el mapa celular de sangre y tumor junto con la composición tisular bajo una sola leyenda.",
      "Aquí mostramos el Figure assistant. El usuario describe cambios estéticos en lenguaje natural, como ocultar valores de ejes en el panel C, cambiar el panel B a la paleta Magma, simplificar la barra de color o formatear los veintiún gráficos de pares CD8 en una sola solicitud. Cada cambio propuesto se revisa en una tabla antes de aplicarse.",
      "Lo esencial es que editar la apariencia nunca modifica células, medianas ni conteos. Los veintiún gráficos permanecen vinculados al análisis guardado y se exportan directamente en PNG, SVG o PDF."
    ],
    "cues": {
      "en": [
        {
          "show": "3-panel linked figure (A, B, C)",
          "point": "A: by patient; B: marker heatmap; C: blood/tumor UMAPs + tissue bars with one shared legend. Zero external exports."
        },
        {
          "show": "Scripted Figure assistant demo",
          "point": "Natural-language batch styling (hide ticks in C, Magma + Min/Max in B, all 21 plots at once) with Current vs Proposed diff review."
        },
        {
          "show": "Final 21-plot page + export formats",
          "point": "Formatting never alters underlying data; exports directly to PNG, SVG, or PDF.",
          "bridge": "Next, let's examine the CD8 differentiation trajectory in three dimensions."
        }
      ],
      "es": [
        {
          "show": "Figura vinculada de 3 paneles (A, B, C)",
          "point": "A: por paciente; B: heatmap marcadores; C: UMAPs sangre/tumor + barras con 1 leyenda compartida. Sin exportar tablas."
        },
        {
          "show": "Demo Figure assistant",
          "point": "Edición visual por texto (ejes en C, Magma y Min/Max en B, 21 gráficos a la vez) revisando tabla Actual vs Propuesto."
        },
        {
          "show": "Página final de 21 gráficos + exportación",
          "point": "Nunca altera los datos subyacentes; exporta directo a PNG, SVG o PDF.",
          "bridge": "Next, let's examine the CD8 differentiation trajectory in three dimensions."
        }
      ]
    }
  },
  "s-rccres": {
    "summary": {
      "en": "A rotating 3D UMAP colored by Slingshot pseudotime traces CD8 differentiation from naive CCR7+ TCF-1+ cells to tumor-resident exhausted states.",
      "es": "Un UMAP 3D giratorio coloreado por pseudotiempo de Slingshot traza la diferenciación CD8 desde vírgenes CCR7+ TCF-1+ hasta residentes agotadas en tumor."
    },
    "en": [
      "Focusing on the CD8 compartment, this rotating 3D UMAP displays Slingshot inferred pseudotime from early naive to late tumor-resident exhausted states.\n\nViewing the embedding in three dimensions clarifies the biological progression: starting from CCR7 and TCF-1 positive naive and progenitor cells, advancing through PD-1 and CD69 activation and tissue residence, and reaching the terminal TIM-3, CD39, and Ki-67 positive exhausted proliferating state enriched in the tumor."
    ],
    "es": [
      "Enfocándonos en el compartimento CD8, este UMAP 3D giratorio muestra el pseudotiempo inferido con Slingshot desde estados vírgenes tempranos hasta estados tumorales residentes agotados.\n\nObservar el embedding en tres dimensiones aclara la progresión biológica: comienza en células vírgenes y progenitoras CCR7+ TCF-1+, avanza hacia activación y residencia tisular con PD-1 y CD69, y culmina en el estado terminal agotado y proliferativo TIM-3+ CD39+ Ki-67+ enriquecido en el tumor."
    ],
    "cues": {
      "en": [
        {
          "show": "Rotating 3D CD8 UMAP + marker trend strip (right)",
          "point": "Slingshot pseudotime: naive/progenitor (CCR7+ TCF-1+) -> activation/residence (PD-1+ CD69+) -> tumor exhausted proliferating (TIM-3+ CD39+ Ki-67+).",
          "bridge": "To close the renal cancer analysis, let's inspect all layers together in one interactive 3D map."
        }
      ],
      "es": [
        {
          "show": "UMAP 3D giratorio + curva de marcadores (der)",
          "point": "Pseudotiempo Slingshot: vírgenes/progenitoras (CCR7+ TCF-1+) -> residencia/activación (PD-1+ CD69+) -> agotadas proliferativas en tumor (TIM-3+ CD39+ Ki-67+).",
          "bridge": "To close the renal cancer analysis, let's inspect all layers together in one interactive 3D map."
        }
      ]
    }
  },
  "s-ctend": {
    "summary": {
      "en": "One interactive browser 3D explorer links cell type, tissue origin, pseudotime trajectories, and individual markers across all 68,936 CD8 T cells.",
      "es": "Un explorador 3D interactivo conecta fenotipo, tejido, trayectorias de pseudotiempo y marcadores individuales en las 68.936 células T CD8."
    },
    "en": [
      "We close the ccRCC study with this interactive 3D explorer covering all sixty-eight thousand nine hundred clustered CD8 T cells.\n\nOn the same cells, we can switch directly between annotated cell types, tissue origin comparing blood and tumor, inferred pseudotime with Slingshot trajectories overlaid, or any individual marker in the panel."
    ],
    "es": [
      "Cerramos el estudio renal con este explorador 3D interactivo sobre las sesenta y ocho mil novecientas células T CD8 agrupadas.\n\nSobre las mismas células podemos alternar directamente entre fenotipos anotados, tejido de origen comparando sangre y tumor, pseudotiempo con trayectorias de Slingshot superpuestas, o cualquier marcador individual del panel."
    ],
    "cues": {
      "en": [
        {
          "show": "Live 3D explorer (click Cell type / Tissue / Pseudotime / Marker)",
          "point": "All ~69k CD8 T cells linked across phenotype, blood vs tumor, Slingshot trajectories, and individual markers.",
          "bridge": "Before showing how to access FlowCV, let me summarize six capabilities built into the platform."
        }
      ],
      "es": [
        {
          "show": "Explorador 3D interactivo (probar Cell type / Tissue / Pseudotime / Marker)",
          "point": "Las ~69k células CD8 enlazadas por fenotipo, sangre vs tumor, trayectorias Slingshot y cada marcador.",
          "bridge": "Before showing how to access FlowCV, let me summarize six capabilities built into the platform."
        }
      ]
    }
  },
  "s-unique": {
    "summary": {
      "en": "Six live FlowCV capabilities: native MCP server, text/voice Figure Assistant with diff review, dual-screen web studios, interactive 3D HTML/MP4/Prism export, hash-verified lineage + .fcv bundles, and parallel multi-method engine.",
      "es": "Seis capacidades operativas en FlowCV: servidor MCP nativo, asistente de figuras por texto/voz, estudios web en doble pantalla, exportación 3D HTML/MP4/Prism, linaje con bloqueo de salidas obsoletas + .fcv y motor paralelo multimétodo."
    },
    "en": [
      "Beyond replicating commercial workflows on real ccRCC data, FlowCV includes six capabilities that are already running in production.\n\nIn the top row, FlowCV provides a native Model Context Protocol server with sixteen OAuth-scoped tools so ChatGPT, Claude, or lab agents can inspect datasets and draft workflows under mandatory human review. Next is our natural-language and voice Figure Assistant for batch-styling twenty or more panels through a diff table. Third are live synced dual-screen web studios, keeping the workflow graph on Screen 1 while gating, unmixing, or inspecting SOM trees on Screen 2.",
      "In the bottom row, Figure Studio exports self-contained interactive 3D HTML files for reviewers, orbit MP4 videos, editable PowerPoint slides, and native GraphPad Prism files.\n\nFor reproducibility, hash-verified lineage blocks reuse of outdated outputs whenever an upstream parameter changes, and packages data, workflow, and results into one portable .fcv file. Finally, the parallel engine compares two unmixing, six batch, eight embedding, four clustering, and six trajectory methods without duplicating FCS files, alongside native FlowJo workspace import.",
      "No single commercial or open cytometry suite combines all six capabilities today. All six are live in FlowCV, free for academia and self-hostable via Docker."
    ],
    "es": [
      "Más allá de replicar flujos comerciales en datos reales de ccRCC, FlowCV incorpora seis capacidades ya operativas en producción.\n\nEn la fila superior, FlowCV ofrece un servidor MCP nativo con dieciséis herramientas vía OAuth2 para conectar ChatGPT, Claude o agentes de laboratorio bajo revisión humana obligatoria; el asistente de figuras por texto y voz para editar en bloque más de veinte paneles revisando cambios previos; y estudios web sincronizados en doble pantalla para mantener el flujo en una pantalla mientras se hace gating, unmixing o revisión SOM en la segunda.",
      "En la fila inferior, Figure Studio exporta archivos HTML 3D interactivos para revisores, videos orbitales MP4, presentaciones editables y archivos nativos de GraphPad Prism.\n\nEn reproducibilidad, el linaje verificado por hash bloquea la reutilización de salidas obsoletas cuando cambia un parámetro previo y empaqueta datos, flujo y resultados en un archivo portable .fcv. Finalmente, el motor paralelo compara dos métodos de unmixing, seis de batch, ocho de embedding, cuatro de clustering y seis trayectorias sin duplicar FCS, con importación nativa de workspaces FlowJo.",
      "Ninguna plataforma comercial o abierta reúne estas seis capacidades hoy. Las seis están funcionando en FlowCV, gratis para la academia y desplegables con Docker."
    ],
    "cues": {
      "en": [
        {
          "show": "Top 3 cards (AI & Ergonomics)",
          "point": "1) Native MCP server (16 tools, human review); 2) Text/voice Figure Assistant (20+ panels, diff table); 3) Synced dual-screen studios."
        },
        {
          "show": "Bottom 3 cards (Export, Lineage, Parallel Engine)",
          "point": "4) Interactive 3D HTML, MP4, .pptx, Prism .pzfx; 5) Hash lineage blocking stale outputs + .fcv bundle; 6) Parallel engine (2/6/8/4/6) + FlowJo .wsp."
        },
        {
          "show": "Bottom comparison bar",
          "point": "Not combined in FlowJo, OMIQ, Cytobank, FCS Express, SpectroFlo, Floreada, or R/CATALYST. Live today, $0 for academia.",
          "bridge": "Here is how your laboratory can access FlowCV today."
        }
      ],
      "es": [
        {
          "show": "3 tarjetas superiores (IA y ergonomía)",
          "point": "1) Servidor MCP (16 herramientas, revisión humana); 2) Figure Assistant texto/voz (20+ paneles, diff); 3) Estudios sincronizados en doble pantalla."
        },
        {
          "show": "3 tarjetas inferiores (Exportación, linaje, motor)",
          "point": "4) 3D HTML interactivo, MP4, .pptx, Prism .pzfx; 5) Bloqueo de salidas obsoletas + paquete .fcv; 6) Motor paralelo (2/6/8/4/6) + .wsp FlowJo."
        },
        {
          "show": "Barra inferior comparativa",
          "point": "No disponibles juntas en FlowJo, OMIQ, Cytobank, FCS Express, SpectroFlo, Floreada ni R/CATALYST. Gratis academia.",
          "bridge": "Here is how your laboratory can access FlowCV today."
        }
      ]
    }
  },
  "s-access": {
    "summary": {
      "en": "FlowCV is free on the web for verified academic emails, self-hostable via Docker, and coming as an offline Windows 11 desktop installer.",
      "es": "FlowCV es gratis en la web con correo académico verificado, autohospedable con Docker y próximamente disponible como instalador offline para Windows 11."
    },
    "en": [
      "FlowCV can be deployed according to each laboratory's needs.\n\nFirst, the web platform hosted by Fundación Ciencia & Vida is open and free for academia. Scanning this QR code or opening apps.cienciavida.org/flowcv with a verified institutional email grants a free Analyst account, with one hundred thirty-seven Chilean institutions and over three thousand institutions across twenty-one countries already enabled.",
      "Second, laboratories or cytometry core facilities that require local data governance can deploy FlowCV on their own servers using Docker.",
      "Third, we are developing a standalone Windows 11 desktop installer that bundles Python, R, and the local database for completely offline analysis."
    ],
    "es": [
      "FlowCV se adapta a distintas necesidades de infraestructura.\n\nPrimero, la plataforma web alojada en Fundación Ciencia & Vida es gratuita para la academia. Con este código QR o en apps.cienciavida.org/flowcv, un correo institucional verificado entrega una cuenta gratuita de analista, con ciento treinta y siete instituciones chilenas y más de tres mil en veintiún países ya habilitadas.",
      "Segundo, los laboratorios o unidades de citometría que requieran control local total pueden desplegar FlowCV en sus propios servidores mediante Docker.",
      "Tercero, estamos desarrollando un instalador independiente para Windows 11 que incluye Python, R y la base de datos para trabajar sin conexión."
    ],
    "cues": {
      "en": [
        {
          "show": "Main web access card + QR code",
          "point": "apps.cienciavida.org/flowcv -> institutional email = free Analyst account (137 Chilean institutions, 3,024 in 21 countries)."
        },
        {
          "show": "Top-right card: Self-hosted Docker",
          "point": "Deploy on your lab or core server; full local data governance."
        },
        {
          "show": "Bottom-right card: Windows 11 installer",
          "point": "In development: Python, R, and database bundled for fully offline use.",
          "bridge": "Let me close with our main conclusions and next steps."
        }
      ],
      "es": [
        {
          "show": "Tarjeta principal acceso web + QR",
          "point": "apps.cienciavida.org/flowcv -> correo institucional = cuenta gratuita (137 en Chile, 3.024 en 21 países)."
        },
        {
          "show": "Tarjeta superior derecha: Docker",
          "point": "Despliegue en servidor propio del laboratorio o core; datos quedan en la institución."
        },
        {
          "show": "Tarjeta inferior derecha: Windows 11",
          "point": "En desarrollo: Python, R y base de datos incluidos para trabajar 100% offline.",
          "bridge": "Let me close with our main conclusions and next steps."
        }
      ]
    }
  },
  "s-concl": {
    "summary": {
      "en": "FlowCV connects data, analytical decisions, and results in one open platform; next steps focus on training courses, immunology community feedback, and scientist-driven features.",
      "es": "FlowCV conecta datos, decisiones analíticas y resultados en una plataforma abierta; próximos pasos: cursos, aportes de la comunidad inmunológica y funciones centradas en científicos."
    },
    "en": [
      "To conclude, FlowCV addresses the analytical bottleneck of high-dimensional flow cytometry through four contributions: integrated methods from spectral unmixing to publication figures in one graphical workflow; recorded analytical decisions with dependency tracking that prevents reuse of stale outputs; shared analytical context across datasets, workflows, and exports; and free institutional access for research and teaching.",
      "Our next steps center on three priorities: organizing hands-on training courses for research and teaching laboratories, incorporating direct feedback from the immunology community to guide methods and usability, and developing new analytical features shaped by scientists' daily workflows."
    ],
    "es": [
      "Para concluir, FlowCV responde al cuello de botella analítico de la citometría de alta dimensión mediante cuatro aportes: métodos integrados desde unmixing hasta figuras en un flujo gráfico; registro de decisiones con control de dependencias que bloquea salidas obsoletas; contexto analítico compartido en datasets, workflows y exportaciones; y acceso institucional gratuito para investigación y docencia.",
      "Nuestros próximos pasos se enfocan en tres prioridades: organizar cursos prácticos para laboratorios de investigación y docencia, incorporar comentarios directos de la comunidad inmunológica para guiar métodos y usabilidad, y desarrollar nuevas funciones construidas a partir del trabajo diario de los científicos."
    ],
    "cues": {
      "en": [
        {
          "show": "4 conclusion cards",
          "point": "1) Integrated graphical workflow; 2) Recorded parameters + stale-output protection; 3) Shared analytical context; 4) Free access for research & teaching."
        },
        {
          "show": "Next steps row",
          "point": "1) Training courses; 2) Immunology community input; 3) New scientist-driven features.",
          "bridge": "Finally, I would like to acknowledge the people and institutions behind this work."
        }
      ],
      "es": [
        {
          "show": "4 tarjetas de conclusiones",
          "point": "1) Métodos integrados; 2) Decisiones registradas + bloqueo obsoleto; 3) Contexto compartido; 4) Acceso gratuito investigación y docencia."
        },
        {
          "show": "Fila próximos pasos",
          "point": "1) Cursos prácticos; 2) Feedback de la comunidad inmunológica; 3) Nuevas funciones para el trabajo diario científico.",
          "bridge": "Finally, I would like to acknowledge the people and institutions behind this work."
        }
      ]
    }
  },
  "s-ack": {
    "summary": {
      "en": "Acknowledgements: patients of Hospital Barros Luco Trudeau, Immunoncology Lab team, Universidad de Chile, Centro Ciencia & Vida / USS, and ANID funding.",
      "es": "Agradecimientos: pacientes del Hospital Barros Luco Trudeau, equipo del Laboratorio de Inmunooncología, Universidad de Chile, Centro Ciencia & Vida / USS y financiamiento ANID."
    },
    "en": [
      "First, I would like to thank the patients of Hospital Barros Luco Trudeau who donated their blood and tumor samples to science.\n\nI thank our team at the Immunoncology Laboratory at Centro Ciencia & Vida and Universidad San Sebastián, especially Catalina Bustamante for the ccRCC study and Alvaro Lladser for leading the group, as well as our collaborators at Universidad de Chile for access to the Cytek Aurora, and ANID Basal, FONDECYT, and FONDEQUIP for research funding.\n\nThank you very much for your attention. I am happy to take any questions."
    ],
    "es": [
      "Primero, agradezco a las y los pacientes del Hospital Barros Luco Trudeau que donaron sus muestras de sangre y tumor a la ciencia.\n\nAgradezco a nuestro equipo del Laboratorio de Inmunooncología en Centro Ciencia & Vida y la Universidad San Sebastián, especialmente a Catalina Bustamante por el estudio renal y a Álvaro Lladser por dirigir el grupo, a nuestros colaboradores de la Universidad de Chile por el acceso al Cytek Aurora, y a ANID Basal, FONDECYT y FONDEQUIP por el financiamiento.\n\nMuchas gracias por su atención. Con gusto respondo sus preguntas."
    ],
    "cues": {
      "en": [
        {
          "show": "Patients, team portraits, institutions & ANID funding",
          "point": "Thank Hospital Barros Luco patients, Catalina Bustamante, Alvaro Lladser & lab team, U. de Chile (Cytek Aurora), Centro Ciencia & Vida / USS, ANID.",
          "bridge": "Thank you very much for your attention. I am happy to take any questions."
        }
      ],
      "es": [
        {
          "show": "Pacientes, retratos del equipo, logos y financiamiento ANID",
          "point": "Agradecer pacientes Hospital Barros Luco, Catalina Bustamante, Álvaro Lladser y equipo, U. de Chile (Aurora), FCV/USS, ANID.",
          "bridge": "Thank you very much for your attention. I am happy to take any questions."
        }
      ]
    }
  }
};
