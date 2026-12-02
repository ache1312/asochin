// Spoken scientific script for 17-slide ASOCHIN 2026 deck (+ R1 backup) · EN & ES
// Designed for oral delivery: short breathable sentences, readable digits, subtle per-slide conclusions, zero next-slide spoilers.
window.DECK_NOTES = {
  "s-title": {
    "summary": {
      "en": "FlowCV is an open platform that runs high-dimensional flow cytometry end to end, keeping data, decisions, and figures connected.",
      "es": "FlowCV es una plataforma abierta que ejecuta citometría de alta dimensión de principio a fin, manteniendo conectados datos, decisiones y figuras."
    },
    "en": [
      "Today I will present FlowCV, an open platform we built for high-dimensional flow cytometry.\n\nOur goal is simple: run the full analysis in one place, keeping raw data, analytical decisions, and publication figures permanently connected."
    ],
    "es": [
      "Hoy presentaré FlowCV, una plataforma abierta que desarrollamos para citometría de flujo de alta dimensión.\n\nNuestro objetivo es simple: ejecutar el análisis completo en un solo lugar, manteniendo conectados los datos crudos, las decisiones analíticas y las figuras."
    ],
    "cues": {
      "en": [{}],
      "es": [{}]
    }
  },
  "s-spec": {
    "summary": {
      "en": "64-detector spectral unmixing yields clean marker intensities from one cell, shifting the bottleneck from acquisition to three analytical limits.",
      "es": "El unmixing en 64 detectores obtiene intensidades limpias por marcador, trasladando el límite de la adquisición a tres desafíos analíticos."
    },
    "en": [
      "Here is one real T cell from a human kidney tumor measured on a spectral cytometer.\n\nInstead of one detector per dye, 64 detectors capture its entire emission spectrum as a single mixed curve.",
      "From single-stain controls, we measure the pure spectral fingerprint of each fluorophore in our 18-color panel, plus cellular autofluorescence.",
      "Spectral unmixing separates that mixed signal into one clean intensity per marker.\n\nOn the right, we can immediately read this cell's phenotype: an exhausted, tumor-resident CD8 T cell.",
      "This lets us measure far more markers in a single tube while modeling autofluorescence directly. FlowCV supports conventional panels too, though today we focus on spectral data.\n\nThe trade-off is clear: controls must match the panel carefully, and we now have many more dimensions to interpret together.",
      "At this scale, acquisition is no longer the limiting step.\n\nData analysis is, shaped by three concrete challenges: phenotypic complexity, data reuse at scale, and fragmented tools."
    ],
    "es": [
      "Aquí tenemos una célula T real de un tumor renal humano medida en un citómetro espectral.\n\nEn lugar de un detector por fluoróforo, 64 detectores capturan todo su espectro de emisión como una sola curva mezclada.",
      "Con controles de tinción individual medimos la firma espectral pura de cada fluoróforo de nuestro panel de 18 colores, más la autofluorescencia celular.",
      "El unmixing espectral separa esa señal mezclada en una intensidad limpia por marcador.\n\nA la derecha ya leemos el fenotipo de esta célula: una célula T CD8 residente y agotada de tumor.",
      "Esto permite medir muchos más marcadores en un solo tubo y modelar la autofluorescencia directamente. FlowCV también soporta paneles convencionales, aunque hoy nos enfocamos en datos espectrales.\n\nLa contrapartida es clara: los controles deben coincidir con el panel y terminamos con muchas más dimensiones que interpretar en conjunto.",
      "A esta escala, la adquisición ya no es el paso limitante.\n\nEl límite es el análisis de datos, marcado por tres desafíos concretos: complejidad fenotípica, reutilización de datos a escala y herramientas fragmentadas."
    ],
    "cues": {
      "en": [{}, {}, {}, {}, {}],
      "es": [{}, {}, {}, {}, {}]
    }
  },
  "s-dims": {
    "summary": {
      "en": "17 markers create 136 2D plots and 50 markers create 1,225, so manual 2D gating leaves over 95% of combinations unseen.",
      "es": "17 marcadores generan 136 gráficos 2D y 50 marcadores generan 1.225, dejando más del 95% de las combinaciones fuera del gating manual."
    },
    "en": [
      "Here are all 17 markers from one real renal tumor sample, plotted in pairwise 2D views.\n\nEven a moderate spectral panel creates 136 plots. In practice, manual gating inspects only 3 to 6 marker pairs, leaving over 95% of combinations unseen.",
      "As panels grew from 1 or 2 markers in the 1970s to 50-marker spectral panels like OMIP-102, pairwise views exploded quadratically to 1,225 plots per sample.\n\nOur entire 17-marker panel is just 11% of that grid.",
      "We invest heavily to measure every marker on every cell, yet sequential 2D gating only tests the few populations we already expected.\n\nDiscovering biology across the full panel requires analyzing all dimensions together."
    ],
    "es": [
      "Aquí graficamos de a pares los 17 marcadores de una sola muestra real de tumor renal.\n\nIncluso un panel espectral moderado genera 136 gráficos. En la práctica, el gating manual revisa solo 3 a 6 pares, dejando más del 95% de las combinaciones sin explorar.",
      "Al pasar de 1 o 2 marcadores en los años 70 a paneles de 50 marcadores como OMIP-102, las vistas 2D explotaron cuadráticamente hasta 1.225 gráficos por muestra.\n\nTodo nuestro panel de 17 marcadores representa apenas el 11% de esa matriz.",
      "Invertimos mucho en medir cada marcador en cada célula, pero el gating 2D secuencial solo confirma las pocas poblaciones que ya esperábamos.\n\nDescubrir biología en el panel completo exige analizar todas las dimensiones en conjunto."
    ],
    "cues": {
      "en": [{}, {}, {}],
      "es": [{}, {}, {}]
    }
  },
  "s-gold": {
    "summary": {
      "en": "Raw .fcs files hold only detector intensities; five analytical layers sit outside the file and must stay linked for reproducibility and reuse.",
      "es": "Los .fcs guardan solo intensidades crudas; cinco capas analíticas quedan fuera y deben mantenerse vinculadas para reproducir o reutilizar un estudio."
    },
    "en": [
      "What we archive on disk is only the tip of the iceberg: raw .fcs fluorescence intensities.\n\nFive essential analytical layers live outside that file: spectral unmixing, scaling cofactors, gating hierarchies, high-dimensional parameters, and biological labels.\n\nMeanwhile, a single active lab accumulates around 14,000 FCS files and 4 billion cells over ten years.",
      "That volume already strains public infrastructure. In October 2026, FlowRepository had to pause new uploads due to storage limits.\n\nDuplicating raw .fcs files across separate programs only multiplies that footprint.",
      "Projects like 10,000 Immunomes show what becomes possible at scale: millions of published cells reanalyzed with zero new experiments.\n\nReusing cytometry data only works when raw files and their analytical context stay together."
    ],
    "es": [
      "Lo que archivamos en disco es solo la punta del iceberg: las intensidades crudas del archivo .fcs.\n\nCinco capas analíticas esenciales viven fuera de ese archivo: unmixing espectral, cofactores de escalado, jerarquías de gates, parámetros multidimensionales y etiquetas biológicas.\n\nMientras tanto, un solo laboratorio activo acumula cerca de 14.000 archivos FCS y 4.000 millones de células en diez años.",
      "Ese volumen ya tensiona la infraestructura pública. En octubre de 2026, FlowRepository tuvo que pausar nuevas cargas por límites de almacenamiento.\n\nDuplicar archivos .fcs entre programas separados solo multiplica esa presión.",
      "Proyectos como 10,000 Immunomes muestran lo que es posible a gran escala: millones de células publicadas reanalizadas sin nuevos experimentos.\n\nReutilizar datos de citometría solo funciona cuando los archivos crudos y su contexto analítico permanecen juntos."
    ],
    "cues": {
      "en": [{}, {}, {}],
      "es": [{}, {}, {}]
    }
  },
  "s-gap": {
    "summary": {
      "en": "Splitting analysis across commercial licenses or custom scripts detaches figures from cells; FlowCV unifies the full graphical workflow free for academia.",
      "es": "Dividir el análisis entre licencias o scripts desconecta las figuras de las células; FlowCV unifica todo el flujo gráfico gratis para la academia."
    },
    "en": [
      "In our original study, spectral unmixing ran in SpectroFlo, gating in FlowJo, and UMAP with FlowSOM in OMIQ.\n\nThat meant transferring files between programs and maintaining 2 or 3 paid licenses per lab.",
      "Strong open-source packages exist for every step, from Honeychrome and AutoSpectral to flowCore, FlowKit, CATALYST, and FlowSOM.\n\nConnecting them, however, requires coding expertise and continuous script maintenance.",
      "In both routes, statistics and figures usually move to another tool like GraphPad Prism, Excel, R, or Python.\n\nExporting count tables cuts the link between the final figure and the cells behind it.",
      "We built FlowCV to keep that entire chain intact.\n\nIt runs one open graphical workflow, free for academia, from raw .fcs or FlowJo workspaces straight through unmixing, gating, clustering, statistics, and linked figures."
    ],
    "es": [
      "En nuestro estudio original, el unmixing corrió en SpectroFlo, el gating en FlowJo, y UMAP con FlowSOM en OMIQ.\n\nEso implicaba mover archivos entre programas y mantener 2 o 3 licencias pagas por laboratorio.",
      "Existen muy buenas herramientas abiertas para cada paso, desde Honeychrome y AutoSpectral hasta flowCore, FlowKit, CATALYST y FlowSOM.\n\nConectarlas, sin embargo, exige programar y mantener scripts de forma continua.",
      "En ambas rutas, la estadística y las figuras suelen pasar a otro software como GraphPad Prism, Excel, R o Python.\n\nExportar tablas de conteo corta el vínculo entre la figura final y las células que la produjeron.",
      "Construimos FlowCV para mantener toda esa cadena intacta.\n\nOpera como un solo flujo gráfico abierto y gratuito para la academia, desde .fcs crudos o workspaces de FlowJo hasta unmixing, gating, clustering, estadística y figuras vinculadas."
    ],
    "cues": {
      "en": [{}, {}, {}, {}],
      "es": [{}, {}, {}, {}]
    }
  },
  "s-rcc": {
    "summary": {
      "en": "Benchmark cohort: 6 ccRCC patients with paired blood and tumor (12 samples, ~138,000 T cells, 17 markers), originally analyzed across SpectroFlo, FlowJo, and OMIQ.",
      "es": "Cohorte de referencia: 6 pacientes ccRCC con sangre y tumor pareados (12 muestras, ~138.000 células T, 17 marcadores), analizados en SpectroFlo, FlowJo y OMIQ."
    },
    "en": [
      "We evaluated FlowCV on a human clear cell renal cell carcinoma cohort from our laboratory.\n\n6 patients donated paired blood and tumor samples at surgery, giving 12 samples and nearly 138,000 T cells, with each patient preserved as a paired biological unit.",
      "Our 17-marker spectral panel spans T-cell lineage, memory, tissue residence, exhaustion, regulation, cytotoxicity, and proliferation.",
      "Catalina Bustamante led the experimental work and original 2025 analysis on surgical samples from Hospital Barros Luco Trudeau. Samples were acquired on a Cytek Aurora and analyzed across SpectroFlo, FlowJo, and OMIQ.\n\nThat published multi-tool analysis gave us a rigorous real-world benchmark."
    ],
    "es": [
      "Evaluamos FlowCV en una cohorte humana de carcinoma renal de células claras de nuestro laboratorio.\n\n6 pacientes aportaron sangre y tumor pareados en cirugía, dando 12 muestras y casi 138.000 células T, manteniendo a cada paciente como unidad biológica pareada.",
      "Nuestro panel espectral de 17 marcadores cubre linaje, memoria, residencia tisular, agotamiento, regulación, citotoxicidad y proliferación de células T.",
      "Catalina Bustamante lideró el trabajo experimental y el análisis original de 2025 con muestras quirúrgicas del Hospital Barros Luco Trudeau. Se adquirieron en un Cytek Aurora y se analizaron en SpectroFlo, FlowJo y OMIQ.\n\nEse análisis multiherramienta fue nuestra referencia real para validar la plataforma."
    ],
    "cues": {
      "en": [{}, {}, {}],
      "es": [{}, {}, {}]
    }
  },
  "s-workflow": {
    "summary": {
      "en": "All 8 analytical modules live on one connected FlowCV canvas from raw .fcs or FlowJo .wsp files, preventing silent stale downstream outputs.",
      "es": "Los 8 módulos analíticos viven en un solo grafo conectado desde .fcs o .wsp de FlowJo, evitando resultados obsoletos silenciosos."
    },
    "en": [
      "Here is the complete renal cancer workflow loaded inside FlowCV.\n\nWe can start directly from raw .fcs files or import existing FlowJo .wsp workspaces. All 8 analytical modules live on one connected canvas with no manual file exports.",
      "Upstream, spectral unmixing, arcsinh scaling, and batch correction act as explicit modules that record every chosen method and parameter.",
      "Downstream, UMAP, FlowSOM, population review, and Figure Studio stay permanently tied to those upstream settings.\n\nIf an input or parameter changes upstream, nothing downstream can silently go stale."
    ],
    "es": [
      "Aquí está el workflow completo del estudio renal cargado dentro de FlowCV.\n\nPodemos partir desde archivos .fcs crudos o importar workspaces .wsp de FlowJo. Los 8 módulos analíticos viven en un solo lienzo conectado, sin exportar archivos entre pasos.",
      "Aguas arriba, el unmixing espectral, el escalado arcsinh y la corrección de batch operan como módulos explícitos que registran cada método y parámetro.",
      "Aguas abajo, UMAP, FlowSOM, la revisión de poblaciones y Figure Studio permanecen enlazados a esas decisiones previas.\n\nSi cambia un insumo o parámetro aguas arriba, nada aguas abajo puede quedar obsoleto en silencio."
    ],
    "cues": {
      "en": [{}, {}, {}],
      "es": [{}, {}, {}]
    }
  },
  "s-unmixing": {
    "summary": {
      "en": "Spectral Unmixing Studio offers 2 validated methods, 64-detector signature QC (0 warnings), and clean CD45RO vs CX3CR1 separation across 3 ccRCC patients.",
      "es": "Spectral Unmixing Studio ofrece 2 métodos validados, QC de firmas en 64 detectores (0 alertas) y separación ortogonal limpia en 3 pacientes reales."
    },
    "en": [
      "Inside Spectral Unmixing Studio, we focus on 2 validated methods: FlowCV reference windows with median estimation, evaluated here across all 12 ccRCC samples, and Honeychrome reference.\n\nAll 64 Cytek Aurora detectors, single-stain controls, and autofluorescence extraction stay configured in one reproducible module.",
      "Before unmixing any sample, the diagnostics view checks every reference spectrum across all 64 detectors alongside the cosine similarity matrix.\n\nIn this panel, 0 channels need review and 0 fluorophore pairs are critically similar.",
      "Here is CD45RO versus CX3CR1 across 3 independent patients.\n\nIn the raw V13-A and V15-A detectors, strong 45-degree spillover blends both signals together. After FlowCV unmixing, both markers resolve into clean orthogonal populations consistently across every patient."
    ],
    "es": [
      "En Spectral Unmixing Studio nos enfocamos en 2 métodos validados: ventanas de referencia por mediana de FlowCV, evaluado en las 12 muestras de ccRCC, y Honeychrome de referencia.\n\nLos 64 detectores del Cytek Aurora, los controles single-stain y la extracción de autofluorescencia quedan configurados en un solo módulo reproducible.",
      "Antes de aplicar el unmixing, el panel de diagnóstico verifica cada espectro de referencia en los 64 detectores junto con la matriz de similitud coseno.\n\nEn este panel, 0 canales requieren revisión y 0 pares de fluoróforos son críticamente similares.",
      "Aquí vemos CD45RO frente a CX3CR1 en 3 pacientes independientes.\n\nEn los detectores crudos V13-A y V15-A, un fuerte spillover a 45 grados mezcla ambas señales. Tras el unmixing de FlowCV, ambos marcadores se separan en poblaciones ortogonales limpias de forma consistente en cada paciente."
    ],
    "cues": {
      "en": [{}, {}, {}],
      "es": [{}, {}, {}]
    }
  },
  "s-batch": {
    "summary": {
      "en": "One workflow branches across 6 batch, 8 embedding, and 4 clustering methods without duplicating files, reproducing our 2025 OMIQ CD8 analysis (12/12 populations, r = 0.999).",
      "es": "Un solo workflow ramifica 6 métodos de batch, 8 de embedding y 4 de clustering sin duplicar archivos, reproduciendo nuestro análisis OMIQ 2025 (12/12 poblaciones, r = 0,999)."
    },
    "en": [
      "In FlowCV, a workflow grows linearly from left to right and branches in parallel from a single scaled dataset, with zero file duplication.\n\nFrom the Modules panel on the right, we can compare 6 batch correction, 8 embedding, and 4 clustering methods side by side. Here we branched MNN, CyCombine, and Harmony directly into UMAP and FlowSOM.",
      "On nearly 37,000 tumor CD8 T cells, we compared FlowCV from raw .fcs on the left against our 2025 SpectroFlo, FlowJo, and OMIQ pipeline on the right. Both maps share the exact same 12-population legend.\n\nFlowCV recovers all 12 populations from scratch. Both 14-marker profiles and population frequencies correlate at r = 0.999, with a median difference of 0.4 percentage points across all 6 patients.\n\nOne open workflow reproduces the entire multi-tool commercial pipeline."
    ],
    "es": [
      "En FlowCV, un workflow crece linealmente de izquierda a derecha y se ramifica en paralelo desde un solo dataset escalado, sin duplicar archivos.\n\nDesde el panel de módulos a la derecha podemos comparar 6 métodos de corrección de batch, 8 de embedding y 4 de clustering lado a lado. Aquí ramificamos MNN, CyCombine y Harmony directo hacia UMAP y FlowSOM.",
      "En casi 37.000 células T CD8 tumorales comparamos FlowCV desde .fcs crudos a la izquierda contra nuestro flujo 2025 en SpectroFlo, FlowJo y OMIQ a la derecha. Ambos mapas usan exactamente la misma leyenda de 12 poblaciones.\n\nFlowCV recupera las 12 poblaciones desde cero. Tanto los perfiles de 14 marcadores como las frecuencias correlacionan con r = 0,999, con una diferencia mediana de 0,4 puntos porcentuales en los 6 pacientes.\n\nUn solo flujo abierto reproduce todo el pipeline comercial multiherramienta."
    ],
    "cues": {
      "en": [{}, {}],
      "es": [{}, {}]
    }
  },
  "s-figstudio": {
    "summary": {
      "en": "Figure Studio builds 30 native cytometry plot types from saved results, syncs panels in Compare Groups, and exports directly to SVG, PDF, .pptx, Prism, and 3D HTML.",
      "es": "Figure Studio arma 30 gráficos nativos desde resultados guardados, sincroniza paneles en Compare Groups y exporta a SVG, PDF, .pptx, Prism y 3D HTML."
    },
    "en": [
      "In Figure Studio, publication panels are built directly from saved workflow outputs, with no table exports.\n\nFlowCV includes 30 native cytometry plot types across 6 families, covering single-cell embeddings, marker expression, population abundance, differential statistics, and gating or SOM trees.",
      "Instead of formatting panels one by one, you can link them in a Compare Group so axes, scales, fonts, and sizes stay aligned.\n\nYou can also copy exact population palettes by cluster identity, or automatically lay out one plot across every marker, tissue, or patient.",
      "Every visual parameter stays under your control, including display scales, thresholds, point sizes, and reusable per-sample PDF templates.\n\nFigures export directly to SVG, PDF, PowerPoint, GraphPad Prism, and interactive 3D HTML, while remaining permanently connected to the underlying data."
    ],
    "es": [
      "En Figure Studio, los paneles de publicación se construyen directo desde los resultados guardados, sin exportar tablas.\n\nFlowCV incluye 30 tipos de gráficos nativos en 6 familias, cubriendo embeddings celulares, expresión de marcadores, abundancia, estadística diferencial y árboles de gating o SOM.",
      "En vez de ajustar cada panel uno por uno, puedes agruparlos en un Compare Group para mantener alineados ejes, escalas, fuentes y tamaños.\n\nTambién puedes copiar paletas exactas por identidad de población, o desplegar automáticamente un gráfico por cada marcador, tejido o paciente.",
      "Cada parámetro visual sigue bajo tu control, incluyendo escalas, umbrales, tamaños de punto y plantillas reutilizables con reportes PDF por muestra.\n\nLas figuras se exportan directo a SVG, PDF, PowerPoint, GraphPad Prism y 3D HTML interactivo, siempre conectadas a los datos originales."
    ],
    "cues": {
      "en": [{}, {}, {}],
      "es": [{}, {}, {}]
    }
  },
  "s-rccsteps": {
    "summary": {
      "en": "Backup slide R1: one joint 17-marker analysis across all 138,024 CD4 and CD8 T cells quantifies paired blood-to-tumor shifts across 10 annotated populations.",
      "es": "Respaldo R1: un solo análisis conjunto de 17 marcadores sobre las 138.024 células T CD4 y CD8 cuantifica los cambios pareados sangre-tumor en 10 poblaciones."
    },
    "en": [
      "Here we replace 136 manual 2D plots with one joint 17-marker analysis across all 138,024 CD4 and CD8 T cells.\n\nOn the left, marker distributions reveal global shifts from blood to tumor, like CD69 rising from 5% to 62%. Next to it, UMAP and FlowSOM integrate all 17 markers into one shared map.",
      "In panel 3, we annotate across 10 defining markers at once. This resolves 5 CD8 subsets and 5 CD4 subsets, including CD8 effector, resident exhausted CD8, and CD4 regulatory T cells.",
      "Panel 4 quantifies the paired blood-to-tumor shift across all 10 populations.\n\nResident exhausted CD8 T cells expand from under 1% in blood to 33% in tumor. Circulating CD8 effector cells drop from 32% to 5%. Meanwhile, CD4 Tregs double from 4% to 8%, and tumor-resident CD4 cells reach 17%.\n\nOne multidimensional view captures the entire T-cell landscape quantitatively."
    ],
    "es": [
      "Aquí reemplazamos 136 gráficos 2D manuales por un solo análisis conjunto de 17 marcadores en las 138.024 células T CD4 y CD8.\n\nA la izquierda, las distribuciones muestran cambios globales sangre-tumor, como CD69 subiendo de 5% a 62%. Al lado, UMAP y FlowSOM integran los 17 marcadores en un solo mapa.",
      "En el panel 3 anotamos sobre 10 marcadores simultáneos. Esto resuelve 5 estados CD8 y 5 estados CD4, incluyendo CD8 efectoras, CD8 residentes agotadas y Treg CD4.",
      "El panel 4 cuantifica el cambio pareado sangre-tumor en las 10 poblaciones.\n\nLas CD8 residentes agotadas crecen de menos de 1% en sangre a 33% en tumor. Las CD8 efectoras circulantes bajan de 32% a 5%. Mientras tanto, las Treg CD4 se duplican de 4% a 8% y las CD4 residentes llegan a 17%.\n\nUna sola vista multidimensional captura cuantitativamente todo el paisaje T."
    ],
    "cues": {
      "en": [{}, {}, {}],
      "es": [{}, {}, {}]
    }
  },
  "s-figure": {
    "summary": {
      "en": "Three linked CD8 panels (A, B, C) are assembled on one page; the Figure assistant batch-styles 21+ plots with diff review without altering underlying data.",
      "es": "Tres paneles vinculados de CD8 (A, B, C) en una página; el Figure assistant formatea 21+ gráficos con tabla de revisión sin alterar los datos."
    },
    "en": [
      "Here is a linked 3-panel CD8 figure assembled on one Figure Studio page.\n\nPanel A maps patient-level UMAPs and sample composition. Panel B summarizes median marker expression across subsets. Panel C pairs the blood and tumor maps with pooled tissue composition under one shared legend.",
      "To avoid repetitive formatting, the Figure assistant takes plain-language instructions. For example, we can hide axis ticks in Panel C, switch Panel B to Magma, or restyle 21 pairwise scatterplots at once.\n\nEvery proposed edit appears in a Current-versus-Proposed table before anything is applied.",
      "Crucially, the assistant only edits visual style. It can never alter a cell, a median, or a count.\n\nAll 21 panels remain locked to the saved analysis and export directly as PNG, SVG, or PDF."
    ],
    "es": [
      "Aquí vemos una figura vinculada de 3 paneles de CD8 armada en una sola página de Figure Studio.\n\nEl panel A muestra el UMAP y composición por paciente. El panel B resume la expresión mediana de marcadores por subtipo. El panel C une los mapas de sangre y tumor con la composición tisular bajo una leyenda compartida.",
      "Para evitar formato repetitivo, el Figure assistant recibe instrucciones en lenguaje natural. Por ejemplo, ocultar ejes en el panel C, cambiar el panel B a Magma o formatear 21 gráficos de pares a la vez.\n\nCada cambio propuesto pasa por una tabla Actual versus Propuesto antes de aplicarse.",
      "Lo esencial es que el asistente solo edita apariencia visual. Nunca puede modificar una célula, una mediana ni un conteo.\n\nLos 21 paneles permanecen ligados al análisis guardado y se exportan directo en PNG, SVG o PDF."
    ],
    "cues": {
      "en": [{}, {}, {}],
      "es": [{}, {}, {}]
    }
  },
  "s-rccres": {
    "summary": {
      "en": "A rotating 3D UMAP colored by Slingshot pseudotime traces CD8 differentiation from naive CCR7+ TCF-1+ cells to tumor-resident exhausted states.",
      "es": "Un UMAP 3D giratorio con pseudotiempo de Slingshot traza la diferenciación CD8 desde vírgenes CCR7+ TCF-1+ hasta residentes agotadas en tumor."
    },
    "en": [
      "In three dimensions, this rotating UMAP maps Slingshot pseudotime across the CD8 T-cell compartment.\n\nThe biological trajectory separates clearly: from CCR7+ TCF-1+ naive and progenitor cells, through PD-1+ CD69+ activation and tissue residence, to the TIM-3+ CD39+ Ki-67+ exhausted proliferating state.\n\nThat terminal exhausted state is the compartment that expands and dominates inside the renal tumor."
    ],
    "es": [
      "En tres dimensiones, este UMAP giratorio mapea el pseudotiempo de Slingshot en el compartimento T CD8.\n\nLa progresión biológica se separa con claridad: desde células vírgenes y progenitoras CCR7+ TCF-1+, pasando por activación y residencia tisular PD-1+ CD69+, hasta el estado terminal agotado y proliferativo TIM-3+ CD39+ Ki-67+.\n\nEse estado terminal agotado es el compartimento que se expande y domina dentro del tumor renal."
    ],
    "cues": {
      "en": [{}],
      "es": [{}]
    }
  },
  "s-ctend": {
    "summary": {
      "en": "One interactive browser 3D explorer links phenotypes, blood vs tumor origin, Slingshot trajectories, and individual markers across ~69,000 CD8 T cells.",
      "es": "Un explorador 3D interactivo conecta fenotipos, sangre vs tumor, trayectorias Slingshot y marcadores individuales en ~69.000 células T CD8."
    },
    "en": [
      "We can inspect all ~69,000 clustered CD8 T cells live in a single interactive 3D explorer.\n\nDirectly in the browser, we switch between annotated cell types, blood versus tumor origin, Slingshot trajectories, or any individual marker in the panel.\n\nThis exact interactive view exports as a standalone HTML file so collaborators and reviewers can explore the cells themselves."
    ],
    "es": [
      "Podemos explorar en vivo las ~69.000 células T CD8 agrupadas en un solo mapa 3D interactivo.\n\nDirecto en el navegador alternamos entre tipos celulares anotados, origen en sangre o tumor, trayectorias de Slingshot o cualquier marcador individual del panel.\n\nEsta misma vista interactiva se exporta como un archivo HTML independiente para que colaboradores y revisores exploren los datos por sí mismos."
    ],
    "cues": {
      "en": [{}],
      "es": [{}]
    }
  },
  "s-unique": {
    "summary": {
      "en": "Six live capabilities in FlowCV: native MCP server, text/voice Figure Assistant, dual-screen web studios, 3D HTML/MP4/Prism export, cryptographic lineage + .fcv bundles, and parallel open engine.",
      "es": "Seis capacidades operativas en FlowCV: servidor MCP nativo, Figure Assistant texto/voz, estudios en doble pantalla, exportación 3D HTML/MP4/Prism, linaje criptográfico + .fcv y motor paralelo abierto."
    },
    "en": [
      "Six live capabilities in FlowCV are not combined in other cytometry tools.\n\nOn the top row, a native MCP server connects ChatGPT, Claude, or lab agents via 16 OAuth-scoped tools under mandatory human review.\n\nNext, our text and voice Figure Assistant batch-styles 20+ panels through an explicit diff table. And synced dual-screen studios keep the workflow on Screen 1 while gating, unmixing, or reviewing SOM trees on Screen 2.",
      "On the bottom row, Figure Studio exports interactive 3D HTML for reviewers, orbit MP4 videos, editable PowerPoint slides, and native GraphPad Prism files.\n\nCryptographic lineage blocks stale outputs whenever an upstream parameter changes and bundles data, workflow, and results into one portable .fcv file.\n\nFinally, our open parallel engine imports FlowJo .wsp workspaces and benchmarks multiple methods with zero file duplication. All six capabilities are live in production today."
    ],
    "es": [
      "Seis capacidades operativas de FlowCV no están reunidas en otras herramientas de citometría.\n\nEn la fila superior, un servidor MCP nativo conecta ChatGPT, Claude o agentes de laboratorio mediante 16 herramientas OAuth bajo revisión humana obligatoria.\n\nLuego, el Figure Assistant por texto y voz formatea más de 20 paneles con tabla de revisión explícita. Y los estudios en doble pantalla dejan el workflow en la Pantalla 1 mientras haces gating, unmixing o revisión SOM en la Pantalla 2.",
      "En la fila inferior, Figure Studio exporta HTML 3D interactivo para revisores, videos orbitales MP4, presentaciones PowerPoint editables y archivos nativos de GraphPad Prism.\n\nEl linaje criptográfico bloquea salidas obsoletas cuando cambia un parámetro previo y empaqueta datos, flujo y resultados en un archivo portable .fcv.\n\nPor último, el motor paralelo abierto importa workspaces .wsp de FlowJo y compara métodos sin duplicar archivos. Estas seis capacidades ya están funcionando hoy en producción."
    ],
    "cues": {
      "en": [{}, {}],
      "es": [{}, {}]
    }
  },
  "s-access": {
    "summary": {
      "en": "FlowCV is free for academia on the web (137 Chilean and 3,000+ global institutions), self-hostable via Docker, and coming as an offline Windows 11 installer.",
      "es": "FlowCV es gratis para la academia en la web (137 instituciones en Chile y 3.000+ en 21 países), autohospedable con Docker y próximamente offline en Windows 11."
    },
    "en": [
      "FlowCV is free for academia and adapts to how each laboratory works.\n\nOur web platform hosted by Fundación Ciencia & Vida opens via this QR code or apps.cienciavida.org/flowcv. Any verified institutional email receives a free Analyst account, with 137 Chilean institutions and over 3,000 institutions across 21 countries already enabled.",
      "For laboratories or cytometry core facilities that require local data governance, the full platform self-hosts on your own server with Docker so data stay inside your institution.",
      "We are also finishing a standalone Windows 11 desktop installer with Python, R, and the database bundled inside.\n\nWhether on the web, on a local server, or completely offline, FlowCV remains free for academic research and teaching."
    ],
    "es": [
      "FlowCV es gratuito para la academia y se adapta a la forma de trabajar de cada laboratorio.\n\nNuestra plataforma web alojada en Fundación Ciencia & Vida se abre con este código QR o en apps.cienciavida.org/flowcv. Cualquier correo institucional verificado obtiene una cuenta gratuita de analista, con 137 instituciones en Chile y más de 3.000 en 21 países ya habilitadas.",
      "Para laboratorios o unidades de citometría que necesiten gobierno local de datos, toda la plataforma se despliega en servidor propio con Docker para que los datos no salgan de la institución.",
      "Además estamos terminando un instalador independiente para Windows 11 con Python, R y la base de datos incluidos.\n\nYa sea en la web, en servidor local o completamente offline, FlowCV sigue siendo gratuito para investigación y docencia."
    ],
    "cues": {
      "en": [{}, {}, {}],
      "es": [{}, {}, {}]
    }
  },
  "s-concl": {
    "summary": {
      "en": "FlowCV unifies high-dimensional analysis, tracks dependencies to block stale results, preserves context, and stays free for academic research and teaching.",
      "es": "FlowCV unifica el análisis multidimensional, bloquea salidas obsoletas, preserva el contexto analítico y es gratuito para investigación y docencia."
    },
    "en": [
      "To conclude, FlowCV addresses the analytical limit of modern cytometry through four core principles.\n\nIt unifies spectral unmixing through publication figures in one graphical workflow. It records every parameter and blocks stale outputs.\n\nIt keeps analytical context linked to datasets and exports, and it provides free institutional access for research and teaching.",
      "Moving forward, our priorities are hands-on training courses, direct input from the immunology community, and new features shaped by daily scientific work.\n\nFlowCV keeps data, decisions, and figures connected, and it is ready for your datasets today."
    ],
    "es": [
      "Para concluir, FlowCV responde al límite analítico de la citometría moderna sobre cuatro pilares.\n\nUnifica desde el unmixing espectral hasta las figuras en un solo flujo gráfico. Registra cada parámetro y bloquea salidas obsoletas.\n\nMantiene el contexto analítico ligado a datos y exportaciones, y ofrece acceso institucional gratuito para investigación y docencia.",
      "Hacia adelante, nuestras prioridades son cursos prácticos, retroalimentación directa de la comunidad inmunológica y nuevas funciones guiadas por el trabajo científico diario.\n\nFlowCV mantiene conectados datos, decisiones y figuras, y ya está listo para sus datos hoy."
    ],
    "cues": {
      "en": [{}, {}],
      "es": [{}, {}]
    }
  },
  "s-ack": {
    "summary": {
      "en": "Acknowledgements: patients of Hospital Barros Luco Trudeau, Immunoncology Lab team, Universidad de Chile, Centro Ciencia & Vida / USS, and ANID funding.",
      "es": "Agradecimientos: pacientes del Hospital Barros Luco Trudeau, equipo del Laboratorio de Inmunooncología, Universidad de Chile, Centro Ciencia & Vida / USS y financiamiento ANID."
    },
    "en": [
      "First, I would like to thank the patients at Hospital Barros Luco Trudeau who donated their blood and tumor samples to science.\n\nI thank our team at the Immunoncology Laboratory at Centro Ciencia & Vida and Universidad San Sebastián, especially Catalina Bustamante for the ccRCC study and Alvaro Lladser for leading the group.\n\nWe also thank our collaborators at Universidad de Chile for access to the Cytek Aurora, and ANID Basal, FONDECYT, and FONDEQUIP for research funding.\n\nThank you very much for your attention. I am happy to take your questions."
    ],
    "es": [
      "Primero, agradezco a las y los pacientes del Hospital Barros Luco Trudeau que donaron sus muestras de sangre y tumor a la ciencia.\n\nAgradezco a nuestro equipo del Laboratorio de Inmunooncología en Centro Ciencia & Vida y la Universidad San Sebastián, especialmente a Catalina Bustamante por el estudio renal y a Álvaro Lladser por dirigir el grupo.\n\nTambién agradecemos a nuestros colaboradores de la Universidad de Chile por el acceso al Cytek Aurora, y a ANID Basal, FONDECYT y FONDEQUIP por el financiamiento.\n\nMuchas gracias por su atención. Con gusto respondo sus preguntas."
    ],
    "cues": {
      "en": [{}],
      "es": [{}]
    }
  }
};
