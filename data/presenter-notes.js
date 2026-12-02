// Fluid scientific speaker script for 17-slide ASOCHIN 2026 deck (+ R1 backup) · EN & ES
// Calm, direct seminar prose: zero rhetorical questions, zero next-slide spoilers, subtle conclusions, smooth continuity.
window.DECK_NOTES = {
  "s-title": {
    "summary": {
      "en": "FlowCV is an open platform that runs high-dimensional flow cytometry from start to finish inside one connected workflow.",
      "es": "FlowCV es una plataforma abierta que ejecuta citometría de alta dimensión de principio a fin dentro de un solo flujo conectado."
    },
    "en": [
      "Today I will present FlowCV, an open platform we developed for high-dimensional flow cytometry.\n\nOur goal is to run the full analysis in one place, keeping raw data, analytical decisions, and publication figures connected."
    ],
    "es": [
      "Hoy presentaré FlowCV, una plataforma abierta que desarrollamos para citometría de flujo de alta dimensión.\n\nNuestro objetivo es ejecutar el análisis completo en un solo lugar, manteniendo conectados los datos crudos, las decisiones analíticas y las figuras."
    ],
    "cues": {
      "en": [{}],
      "es": [{}]
    }
  },
  "s-spec": {
    "summary": {
      "en": "64-detector spectral unmixing resolves clean marker profiles from one cell, shifting the real bottleneck from acquisition to analysis.",
      "es": "El unmixing espectral en 64 detectores resuelve perfiles limpios por marcador, trasladando el verdadero límite de la adquisición al análisis."
    },
    "en": [
      "To see where the real limit in modern cytometry sits, we can start with one T cell from a human kidney tumor measured on a spectral cytometer.\n\nInstead of one detector per fluorophore, 64 detectors record its full emission spectrum as one combined curve.",
      "From single-stain controls, we measure the pure spectral signature of each dye in our 18-color panel, along with cellular autofluorescence.",
      "Spectral unmixing separates that combined signal into one clean intensity per marker.\n\nOn the right, we can read this cell's phenotype directly: an exhausted, tumor-resident CD8 T cell.",
      "That gives us far larger panels in a single tube while modeling autofluorescence directly. FlowCV supports conventional panels as well, though today we focus on spectral data.\n\nThe trade-off is that controls must match the panel carefully, and we end up with many more dimensions to interpret together.",
      "Once panels reach this size, the cytometer is no longer what holds us back.\n\nThe real limit is data analysis, and it comes down to three things: phenotypic complexity, data reuse, and fragmented tools."
    ],
    "es": [
      "Para ver dónde está hoy el verdadero límite de la citometría moderna, podemos partir con una célula T real de un tumor renal humano medida en un citómetro espectral.\n\nEn lugar de un detector por fluoróforo, 64 detectores registran todo su espectro de emisión como una sola curva combinada.",
      "A partir de controles de tinción individual medimos la firma espectral pura de cada fluoróforo en nuestro panel de 18 colores, junto con la autofluorescencia celular.",
      "El unmixing espectral separa esa señal combinada en una intensidad limpia por marcador.\n\nA la derecha podemos leer directamente su fenotipo: una célula T CD8 residente y agotada de tumor.",
      "Eso nos permite paneles mucho más grandes en un solo tubo y modelar la autofluorescencia directamente. FlowCV también soporta citometría convencional, aunque hoy nos enfocamos en datos espectrales.\n\nLa contrapartida es que los controles deben coincidir muy bien con el panel y terminamos con muchas más dimensiones que interpretar en conjunto.",
      "Cuando los paneles alcanzan este tamaño, el citómetro ya no es lo que nos frena.\n\nEl límite real es el análisis de datos, y se reduce a tres factores: complejidad fenotípica, reutilización de datos y herramientas fragmentadas."
    ],
    "cues": {
      "en": [{}, {}, {}, {}, {}],
      "es": [{}, {}, {}, {}, {}]
    }
  },
  "s-dims": {
    "summary": {
      "en": "17 markers already create 136 2D plots and 50 markers create 1,225, so manual 2D gating leaves over 95% of combinations unseen.",
      "es": "17 marcadores ya generan 136 gráficos 2D y 50 marcadores generan 1.225, dejando más del 95% del panel fuera del gating manual."
    },
    "en": [
      "The first of those limits is phenotypic complexity.\n\nWhen we plot every pair of our 17 markers from a single renal tumor sample in 2D, we already get 136 plots. In routine practice, manual gating inspects only 3 to 6 pairs, leaving over 95% of the panel unexamined.",
      "And panels keep growing. Going from 1 or 2 markers in the 1970s to 50-marker spectral panels like OMIP-102 pushes pairwise 2D views up to 1,225 plots per sample.\n\nOur entire 17-marker panel is only 11% of that grid.",
      "We put a lot of effort into measuring every marker on every cell, yet 2D gating mostly confirms what we already expected to find.\n\nTo see the rest of the biology, we need to analyze all dimensions together."
    ],
    "es": [
      "El primero de esos límites es la complejidad fenotípica.\n\nAl graficar de a pares los 17 marcadores de una sola muestra de tumor renal en 2D, ya obtenemos 136 gráficos. En la práctica diaria, el gating manual revisa apenas 3 a 6 pares, dejando más del 95% del panel sin examinar.",
      "Y los paneles siguen creciendo. Pasar de 1 o 2 marcadores en los años 70 a paneles de 50 marcadores como OMIP-102 lleva las vistas 2D a 1.225 gráficos por muestra.\n\nTodo nuestro panel de 17 marcadores es apenas el 11% de esa matriz.",
      "Invertimos mucho esfuerzo en medir cada marcador en cada célula, pero el gating 2D casi solo confirma lo que ya esperábamos encontrar.\n\nPara ver el resto de la biología, tenemos que analizar todas las dimensiones juntas."
    ],
    "cues": {
      "en": [{}, {}, {}],
      "es": [{}, {}, {}]
    }
  },
  "s-gold": {
    "summary": {
      "en": "Raw .fcs files hold only the visible tip; five analytical context layers sit outside the file and must stay linked for reuse at scale.",
      "es": "Los .fcs guardan solo la punta visible; cinco capas de contexto analítico quedan fuera y deben viajar junto a los datos para reutilizarlos."
    },
    "en": [
      "The second limit appears once an analysis is finished and we want to reproduce or reuse the data.\n\nWhat stays archived on disk is only the tip of the iceberg: raw .fcs intensities. Five layers that define the actual study stay outside the file: spectral unmixing, scaling cofactors, gating hierarchies, high-dimensional parameters, and biological labels.\n\nAt the same time, a single active lab accumulates roughly 14,000 FCS files and 4 billion cells over ten years.",
      "That scale is already putting pressure on public infrastructure. In October 2026, FlowRepository had to pause new uploads because of storage limits.\n\nEvery time a lab duplicates raw .fcs files across separate programs, that footprint grows even faster.",
      "We already know the payoff when reuse works. Meta-analyses like 10,000 Immunomes uncovered new biology across millions of published cells with zero new experiments.\n\nThat kind of reuse is only possible when raw files and their analytical context stay together."
    ],
    "es": [
      "El segundo límite aparece cuando termina un análisis y queremos reproducir o reutilizar los datos.\n\nLo que queda guardado en disco es solo la punta del iceberg: las intensidades crudas del .fcs. Cinco capas que definen realmente el estudio quedan fuera del archivo: unmixing espectral, cofactores de escalado, jerarquías de gates, parámetros multidimensionales y etiquetas biológicas.\n\nAl mismo tiempo, un solo laboratorio activo acumula cerca de 14.000 archivos FCS y 4.000 millones de células en diez años.",
      "Esa escala ya tensiona la infraestructura pública. En octubre de 2026, FlowRepository tuvo que pausar nuevas cargas por límites de almacenamiento.\n\nCada vez que un laboratorio duplica archivos .fcs entre programas separados, ese problema crece todavía más rápido.",
      "Ya conocemos el valor cuando la reutilización funciona. Meta-análisis como 10,000 Immunomes descubrieron nueva biología en millones de células publicadas sin hacer un solo experimento nuevo.\n\nPero ese reúso solo es posible cuando los archivos crudos y su contexto analítico permanecen juntos."
    ],
    "cues": {
      "en": [{}, {}, {}],
      "es": [{}, {}, {}]
    }
  },
  "s-gap": {
    "summary": {
      "en": "Splitting analysis across paid suites or scripts breaks traceability; FlowCV unifies the entire graphical workflow free for academia.",
      "es": "Dividir el análisis entre programas pagos o scripts rompe la trazabilidad; FlowCV unifica el flujo gráfico completo gratis para la academia."
    },
    "en": [
      "In practice, that analytical context breaks down because our standard tools split the workflow across separate programs.\n\nIn our original kidney cancer study, unmixing ran in SpectroFlo, gating in FlowJo, and UMAP with FlowSOM in OMIQ. That meant moving files from one program to another and maintaining 2 or 3 paid licenses.",
      "There are strong open-source packages for every individual step, from Honeychrome and AutoSpectral to flowCore, FlowKit, CATALYST, and FlowSOM.\n\nConnecting them, however, requires coding skills and ongoing script maintenance.",
      "In both routes, statistics and figures usually leave for another program like GraphPad Prism, Excel, R, or Python.\n\nThe moment you export a count table, the figure loses its link to the cells behind it.",
      "That is the exact gap we built FlowCV to close.\n\nOne open graphical workflow, free for academia, running from raw .fcs or FlowJo workspaces straight through unmixing, gating, clustering, statistics, and linked figures."
    ],
    "es": [
      "En la práctica, ese contexto analítico se rompe porque nuestras herramientas habituales dividen el flujo entre programas separados.\n\nEn nuestro estudio original de cáncer renal, el unmixing corrió en SpectroFlo, el gating en FlowJo, y UMAP con FlowSOM en OMIQ. Eso implicaba mover archivos de un programa a otro y mantener 2 o 3 licencias pagas.",
      "Existen muy buenos paquetes abiertos para cada etapa individual, desde Honeychrome y AutoSpectral hasta flowCore, FlowKit, CATALYST y FlowSOM.\n\nConectarlos, sin embargo, exige saber programar y mantener scripts de forma continua.",
      "En ambas rutas, la estadística y las figuras suelen pasar a otro programa más, como GraphPad Prism, Excel, R o Python.\n\nEn el momento en que exportas una tabla de conteos, la figura pierde el vínculo con las células que la originaron.",
      "Esa es exactamente la brecha que construimos FlowCV para cerrar.\n\nUn solo flujo gráfico abierto y gratuito para la academia, desde .fcs crudos o workspaces de FlowJo pasando por unmixing, gating, clustering, estadística y figuras vinculadas."
    ],
    "cues": {
      "en": [{}, {}, {}, {}],
      "es": [{}, {}, {}, {}]
    }
  },
  "s-rcc": {
    "summary": {
      "en": "Real benchmark cohort: 6 ccRCC patients with paired blood and tumor (12 samples, ~138,000 T cells, 17 markers), originally analyzed across SpectroFlo, FlowJo, and OMIQ.",
      "es": "Cohorte real de referencia: 6 pacientes ccRCC con sangre y tumor pareados (12 muestras, ~138.000 células T, 17 marcadores), analizados en SpectroFlo, FlowJo y OMIQ."
    },
    "en": [
      "To evaluate FlowCV on real high-dimensional data, we reanalyzed a human clear cell renal cell carcinoma cohort from our laboratory.\n\n6 patients donated paired blood and tumor samples at surgery, giving 12 samples and nearly 138,000 T cells, with each patient preserved as a paired biological unit.",
      "We stained them with a 17-marker spectral panel covering T-cell lineage, memory, tissue residence, exhaustion, regulation, cytotoxicity, and proliferation.",
      "Catalina Bustamante led the experimental work and the original 2025 analysis using surgical samples from Hospital Barros Luco Trudeau. Samples were acquired on a Cytek Aurora and analyzed across SpectroFlo, FlowJo, and OMIQ.\n\nThat published multi-tool analysis became our benchmark."
    ],
    "es": [
      "Para evaluar FlowCV con datos reales de alta dimensión, reanalizamos una cohorte humana de carcinoma renal de células claras de nuestro laboratorio.\n\n6 pacientes donaron sangre y tumor pareados en cirugía, dando 12 muestras y casi 138.000 células T, preservando a cada paciente como unidad biológica pareada.",
      "Las teñimos con un panel espectral de 17 marcadores que cubre linaje, memoria, residencia tisular, agotamiento, regulación, citotoxicidad y proliferación.",
      "Catalina Bustamante lideró el trabajo experimental y el análisis original de 2025 con muestras quirúrgicas del Hospital Barros Luco Trudeau. Se adquirieron en un Cytek Aurora y se analizaron en SpectroFlo, FlowJo y OMIQ.\n\nEse análisis publicado en tres herramientas se convirtió en nuestra referencia."
    ],
    "cues": {
      "en": [{}, {}, {}],
      "es": [{}, {}, {}]
    }
  },
  "s-workflow": {
    "summary": {
      "en": "The entire renal cancer cohort runs on one 8-module FlowCV canvas from raw .fcs or FlowJo .wsp files, with live dependency tracking.",
      "es": "Toda la cohorte renal corre en un solo lienzo de 8 módulos desde .fcs o .wsp de FlowJo, con seguimiento vivo de dependencias."
    },
    "en": [
      "Here is that exact cohort loaded inside FlowCV.\n\nWe can start from raw .fcs files or import an existing FlowJo .wsp workspace. All 8 analytical modules live on one canvas, so no files need to be exported manually between steps.",
      "Upstream, spectral unmixing, arcsinh scaling, and batch correction act as explicit modules that record every method and parameter directly on the graph.",
      "Downstream, UMAP, FlowSOM, population review, and Figure Studio remain linked to those upstream decisions.\n\nWhen an upstream parameter changes, FlowCV tracks the dependency immediately so stale outputs cannot be reused silently."
    ],
    "es": [
      "Aquí está exactamente esa cohorte cargada dentro de FlowCV.\n\nPodemos partir desde archivos .fcs crudos o importar un workspace .wsp existente de FlowJo. Los 8 módulos analíticos viven en un solo lienzo, sin exportaciones manuales entre pasos.",
      "Aguas arriba, el unmixing espectral, el escalado arcsinh y la corrección de batch operan como módulos explícitos que registran cada método y parámetro directamente en el grafo.",
      "Aguas abajo, UMAP, FlowSOM, la revisión de poblaciones y Figure Studio permanecen enlazados a esas decisiones previas.\n\nCuando cambia un parámetro aguas arriba, FlowCV rastrea la dependencia al instante para que ningún resultado obsoleto se reutilice en silencio."
    ],
    "cues": {
      "en": [{}, {}, {}],
      "es": [{}, {}, {}]
    }
  },
  "s-unmixing": {
    "summary": {
      "en": "Spectral Unmixing Studio provides 2 validated methods, 64-detector signature QC (0 warnings), and clean CD45RO vs CX3CR1 separation across patients.",
      "es": "Spectral Unmixing Studio ofrece 2 métodos validados, QC de firmas en 64 detectores (0 alertas) y separación limpia de CD45RO vs CX3CR1 en pacientes."
    },
    "en": [
      "Starting at the beginning of that workflow, Spectral Unmixing Studio handles the raw 64-detector signal.\n\nIt focuses on 2 validated methods: FlowCV reference windows using median estimation, evaluated here on all 12 renal cancer samples, and Honeychrome reference, with single-stain controls and autofluorescence extraction configured in one module.",
      "Before unmixing a single sample, the diagnostics panel checks every reference signature across all 64 detectors alongside the cosine similarity matrix.\n\nHere, 0 channels flag for review and 0 fluorophore pairs are critically similar.",
      "Across 3 independent patients, we can see the effect directly on CD45RO versus CX3CR1.\n\nIn the raw V13-A and V15-A detectors, strong 45-degree spillover mixes both markers together. After FlowCV unmixing, they separate cleanly into orthogonal populations in every patient."
    ],
    "es": [
      "Partiendo desde el inicio de ese flujo, Spectral Unmixing Studio resuelve la señal cruda de los 64 detectores.\n\nSe enfoca en 2 métodos validados: ventanas de referencia por mediana de FlowCV, evaluado aquí en las 12 muestras renales, y Honeychrome de referencia, con los controles single-stain y la extracción de autofluorescencia en un solo módulo.",
      "Antes de aplicar el unmixing a una sola muestra, el panel de diagnóstico verifica cada firma de referencia en los 64 detectores junto con la matriz de similitud coseno.\n\nAquí, 0 canales requieren revisión y 0 pares de fluoróforos son críticamente similares.",
      "En 3 pacientes independientes vemos el efecto directamente sobre CD45RO frente a CX3CR1.\n\nEn los detectores crudos V13-A y V15-A, un fuerte spillover a 45 grados mezcla ambos marcadores. Tras el unmixing de FlowCV, se separan limpiamente en poblaciones ortogonales en cada paciente."
    ],
    "cues": {
      "en": [{}, {}, {}],
      "es": [{}, {}, {}]
    }
  },
  "s-batch": {
    "summary": {
      "en": "One workflow branches across 6 batch, 8 embedding, and 4 clustering methods with zero file duplication, reproducing our 2025 OMIQ CD8 analysis (12/12 populations, r = 0.999).",
      "es": "Un solo workflow ramifica 6 batch, 8 embedding y 4 clustering sin duplicar archivos y reproduce nuestro análisis OMIQ 2025 (12/12 poblaciones, r = 0,999)."
    },
    "en": [
      "With clean unmixed channels ready, a FlowCV workflow grows from left to right and branches in parallel from a single scaled dataset, with zero file duplication.\n\nFrom the Modules panel on the right, we can compare 6 batch correction, 8 embedding, and 4 clustering methods side by side. Here we branched MNN, CyCombine, and Harmony directly into UMAP and FlowSOM.",
      "Comparing both pipelines on nearly 37,000 tumor CD8 T cells, FlowCV starting from raw .fcs sits on the left, and our 2025 SpectroFlo, FlowJo, and OMIQ analysis sits on the right under the same 12-population legend.\n\nFlowCV recovers all 12 populations from scratch. Both 14-marker profiles and population frequencies correlate at r = 0.999, with a median difference of 0.4 percentage points across all 6 patients.\n\nA single open workflow reproduces the full three-tool commercial analysis."
    ],
    "es": [
      "Con los canales limpiamente separados, un workflow en FlowCV crece de izquierda a derecha y se ramifica en paralelo desde un solo dataset escalado, sin duplicar archivos.\n\nDesde el panel de módulos a la derecha podemos comparar 6 métodos de corrección de batch, 8 de embedding y 4 de clustering lado a lado. Aquí ramificamos MNN, CyCombine y Harmony directo hacia UMAP y FlowSOM.",
      "Al comparar ambos flujos en casi 37.000 células T CD8 tumorales, FlowCV desde .fcs crudos queda a la izquierda y nuestro análisis 2025 en SpectroFlo, FlowJo y OMIQ queda a la derecha bajo exactamente la misma leyenda de 12 poblaciones.\n\nFlowCV recupera las 12 poblaciones desde cero. Tanto los perfiles de 14 marcadores como las frecuencias correlacionan con r = 0,999, con una diferencia mediana de 0,4 puntos porcentuales en los 6 pacientes.\n\nUn solo flujo abierto reproduce por completo el análisis comercial de tres herramientas."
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
      "Once the analytical results are validated, laboratories still spend a large share of their time exporting tables to assemble figures.\n\nIn Figure Studio, panels are built directly from saved outputs across 30 native cytometry plot types, spanning embeddings, marker expression, population abundance, differential statistics, and gating or SOM trees.",
      "Rather than polishing panels one by one, you can link them in a Compare Group so axes, scales, fonts, and sizes stay synchronized.\n\nYou can also copy exact population palettes by cluster identity, or automatically lay out one plot across every marker, tissue, or patient.",
      "You keep full control over every visual detail, from arcsinh or logicle scales to thresholds, point sizes, and reusable per-sample PDF templates.\n\nWhen you export to SVG, PDF, PowerPoint, GraphPad Prism, or interactive 3D HTML, every panel remains anchored to the underlying data."
    ],
    "es": [
      "Una vez validados los resultados analíticos, los laboratorios siguen dedicando gran parte de su tiempo a exportar tablas para armar figuras.\n\nEn Figure Studio, los paneles se construyen directo desde los resultados guardados en 30 tipos de gráficos nativos, cubriendo embeddings, expresión de marcadores, abundancia, estadística diferencial y árboles de gating o SOM.",
      "En lugar de ajustar cada panel uno por uno, puedes enlazarlos en un Compare Group para mantener sincronizados ejes, escalas, fuentes y tamaños.\n\nTambién puedes copiar paletas exactas por identidad de población, o desplegar automáticamente un gráfico por cada marcador, tejido o paciente.",
      "Mantienes control total sobre cada detalle visual, desde escalas arcsinh o logicle hasta umbrales, tamaños de punto y plantillas reutilizables con reportes PDF por muestra.\n\nAl exportar a SVG, PDF, PowerPoint, GraphPad Prism o 3D HTML interactivo, cada panel sigue anclado a los datos originales."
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
      "en": "Three linked CD8 panels (A, B, C) are assembled on one page; the Figure assistant batch-styles 21+ plots with diff review without altering data.",
      "es": "Tres paneles vinculados de CD8 (A, B, C) en una página; el Figure assistant formatea 21+ gráficos con tabla de revisión sin tocar los datos."
    },
    "en": [
      "Applied to our renal tumor CD8 T cells, Figure Studio assembles all 3 linked panels on one page.\n\nPanel A shows the UMAP and sample composition by patient. Panel B summarizes median marker expression across subsets. Panel C combines the blood and tumor UMAPs with pooled tissue composition under one shared legend.",
      "When layout adjustments become repetitive, the Figure assistant handles batch formatting in plain language. We can hide axis ticks in Panel C, switch Panel B to Magma, or restyle 21 pairwise scatterplots in one request.\n\nEvery proposed edit appears in a Current-versus-Proposed table for review before anything is applied.",
      "Most importantly, the assistant only touches visual style. It can never alter a cell, a median, or a count.\n\nAll 21 panels stay true to the saved analysis and export directly to PNG, SVG, or PDF."
    ],
    "es": [
      "Aplicado a nuestras células T CD8 de tumor renal, Figure Studio arma los 3 paneles vinculados en una sola página.\n\nEl panel A muestra el UMAP y la composición por paciente. El panel B resume la expresión mediana de marcadores por subtipo. El panel C une los mapas de sangre y tumor con la composición tisular bajo una sola leyenda.",
      "Cuando los ajustes visuales se vuelven repetitivos, el Figure assistant hace formato en bloque en lenguaje natural. Podemos ocultar ejes en el panel C, cambiar el panel B a Magma o formatear 21 gráficos de pares en una sola instrucción.\n\nCada cambio propuesto aparece primero en una tabla Actual versus Propuesto para revisión antes de aplicarse.",
      "Lo más importante es que el asistente solo toca el estilo visual. Nunca puede modificar una célula, una mediana ni un conteo.\n\nLos 21 paneles se mantienen fieles al análisis guardado y se exportan directo a PNG, SVG o PDF."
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
      "Those static panels show which populations expand. Adding a third dimension reveals how they connect along differentiation.\n\nThis rotating 3D UMAP maps Slingshot pseudotime across the CD8 compartment. The trajectory separates cleanly: from CCR7+ TCF-1+ naive and progenitor cells, through PD-1+ CD69+ activation and tissue residence, into the TIM-3+ CD39+ Ki-67+ exhausted proliferating state.\n\nThat terminal exhausted state is the main compartment expanding inside the renal tumor."
    ],
    "es": [
      "Esos paneles estáticos muestran qué poblaciones se expanden. Sumar una tercera dimensión revela cómo se conectan a lo largo de la diferenciación.\n\nEste UMAP 3D giratorio mapea el pseudotiempo de Slingshot en el compartimento CD8. La trayectoria se separa con claridad: desde vírgenes y progenitoras CCR7+ TCF-1+, pasando por activación y residencia PD-1+ CD69+, hasta el estado agotado y proliferativo TIM-3+ CD39+ Ki-67+.\n\nEse estado terminal agotado es el principal compartimento que se expande dentro del tumor renal."
    ],
    "cues": {
      "en": [{}],
      "es": [{}]
    }
  },
  "s-ctend": {
    "summary": {
      "en": "One interactive browser 3D explorer links phenotypes, blood vs tumor origin, Slingshot trajectories, and markers across ~69,000 CD8 T cells.",
      "es": "Un explorador 3D interactivo conecta fenotipos, sangre vs tumor, trayectorias Slingshot y marcadores en ~69.000 células T CD8."
    },
    "en": [
      "Rather than freezing that trajectory into a static image, we can inspect all ~69,000 clustered CD8 T cells live in the browser.\n\nOn the exact same cells, we switch between annotated phenotypes, blood versus tumor origin, Slingshot trajectories, or any individual marker in the panel.\n\nThis interactive 3D map also exports as a standalone HTML file so collaborators and reviewers can explore the data directly."
    ],
    "es": [
      "En lugar de congelar esa trayectoria en una imagen estática, podemos explorar en vivo las ~69.000 células T CD8 agrupadas directo en el navegador.\n\nSobre exactamente las mismas células alternamos entre fenotipos anotados, origen en sangre o tumor, trayectorias de Slingshot o cualquier marcador individual del panel.\n\nEste mapa 3D interactivo también se exporta como un archivo HTML independiente para que colaboradores y revisores exploren los datos directamente."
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
      "Beyond reproducing this renal cancer study, FlowCV brings together six capabilities that are not combined in other cytometry suites.\n\nFirst, a native MCP server connects ChatGPT, Claude, or lab agents through 16 OAuth-scoped tools under mandatory human review. Second, our text and voice Figure Assistant styles 20+ panels through a reviewable diff table.\n\nThird, live synced dual-screen studios let you keep the workflow on one monitor while gating, unmixing, or inspecting SOM trees on the second.",
      "Fourth, Figure Studio exports interactive 3D HTML for reviewers, orbit MP4 videos, editable PowerPoint slides, and native GraphPad Prism files. Fifth, cryptographic lineage blocks stale results whenever an upstream parameter changes and bundles data, workflow, and outputs into one portable .fcv file.\n\nSixth, our parallel open engine imports FlowJo .wsp workspaces and compares multiple methods without duplicating files. All six capabilities are already running in production."
    ],
    "es": [
      "Más allá de reproducir este estudio de cáncer renal, FlowCV reúne seis capacidades que no están combinadas en otras plataformas de citometría.\n\nPrimero, un servidor MCP nativo conecta ChatGPT, Claude o agentes de laboratorio mediante 16 herramientas OAuth bajo revisión humana obligatoria. Segundo, nuestro Figure Assistant por texto y voz formatea más de 20 paneles con tabla de revisión.\n\nTercero, los estudios web en doble pantalla te permiten dejar el workflow en un monitor mientras haces gating, unmixing o revisión SOM en el segundo.",
      "Cuarto, Figure Studio exporta HTML 3D interactivo para revisores, videos orbitales MP4, presentaciones PowerPoint editables y archivos nativos de GraphPad Prism. Quinto, el linaje criptográfico bloquea salidas obsoletas cuando cambia un parámetro previo y empaqueta datos, flujo y resultados en un solo archivo .fcv portable.\n\nSexto, nuestro motor paralelo abierto importa workspaces .wsp de FlowJo y compara múltiples métodos sin duplicar archivos. Estas seis capacidades ya están funcionando hoy en producción."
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
      "To make FlowCV practical for everyday research, we support three deployment options.\n\nFirst, our web platform hosted by Fundación Ciencia & Vida is open and free for academia. Scanning this QR code or visiting apps.cienciavida.org/flowcv with a verified institutional email grants a free Analyst account, with 137 Chilean institutions and over 3,000 institutions across 21 countries already enabled.",
      "Second, laboratories or cytometry core facilities that require local data governance can deploy FlowCV on their own servers with Docker, keeping all files inside their institution.",
      "Third, we are finishing a standalone Windows 11 desktop installer with Python, R, and the database bundled inside.\n\nWhether on the web, on a local server, or completely offline, FlowCV remains free for academic research and teaching."
    ],
    "es": [
      "Para hacer FlowCV práctico en la investigación diaria, ofrecemos tres modalidades de uso.\n\nPrimero, nuestra plataforma web alojada en Fundación Ciencia & Vida es abierta y gratuita para la academia. Con este código QR o en apps.cienciavida.org/flowcv, un correo institucional verificado entrega una cuenta gratuita de analista, con 137 instituciones en Chile y más de 3.000 en 21 países ya habilitadas.",
      "Segundo, los laboratorios o unidades de citometría que necesiten control local de datos pueden desplegar FlowCV en sus propios servidores con Docker, manteniendo todos los archivos dentro de su institución.",
      "Tercero, estamos terminando un instalador independiente para Windows 11 con Python, R y la base de datos incluidos.\n\nYa sea en la web, en servidor local o completamente offline, FlowCV sigue siendo gratuito para investigación y docencia."
    ],
    "cues": {
      "en": [{}, {}, {}],
      "es": [{}, {}, {}]
    }
  },
  "s-concl": {
    "summary": {
      "en": "FlowCV rests on four pillars: unified workflow, stale-output protection, preserved context, and free academic access.",
      "es": "FlowCV se apoya en cuatro pilares: flujo unificado, protección contra salidas obsoletas, contexto preservado y acceso académico gratuito."
    },
    "en": [
      "To conclude, FlowCV brings high-dimensional cytometry together around four practical pillars.\n\nIt integrates spectral unmixing through publication figures in one graphical workflow. It tracks every analytical decision so stale outputs cannot slip through.\n\nIt keeps analytical context linked to datasets and exports, and it remains free for academic research and teaching.",
      "Moving forward, our focus is on hands-on training courses, direct feedback from the immunology community, and new features shaped by daily lab work.\n\nOur goal is simple: let immunologists spend less time fighting software and more time understanding biology."
    ],
    "es": [
      "Para concluir, FlowCV reúne la citometría de alta dimensión alrededor de cuatro pilares prácticos.\n\nIntegra desde el unmixing espectral hasta las figuras en un solo flujo gráfico. Registra cada decisión analítica para que ningún resultado obsoleto se filtre.\n\nMantiene el contexto analítico unido a los datos y exportaciones, y permanece gratuito para investigación y docencia.",
      "Hacia adelante, nuestro foco está en cursos prácticos, retroalimentación directa de la comunidad inmunológica y nuevas funciones nacidas del trabajo real en el laboratorio.\n\nNuestro objetivo es simple: que quienes hacemos inmunología pasemos menos tiempo peleando con software y más tiempo entendiendo biología."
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
      "Finally, none of this work would be possible without the people and institutions behind it. First, I want to thank the patients at Hospital Barros Luco Trudeau who donated their blood and tumor samples to science.\n\nI thank our team at the Immunoncology Laboratory at Centro Ciencia & Vida and Universidad San Sebastián, especially Catalina Bustamante for the renal cancer study and Alvaro Lladser for leading the group.\n\nWe also thank our collaborators at Universidad de Chile for access to the Cytek Aurora, and ANID Basal, FONDECYT, and FONDEQUIP for funding.\n\nThank you very much for your attention. I am happy to take your questions."
    ],
    "es": [
      "Finalmente, nada de este trabajo sería posible sin las personas e instituciones detrás de él. Primero, quiero agradecer a las y los pacientes del Hospital Barros Luco Trudeau que donaron sus muestras de sangre y tumor a la ciencia.\n\nAgradezco a nuestro equipo del Laboratorio de Inmunooncología en Centro Ciencia & Vida y la Universidad San Sebastián, especialmente a Catalina Bustamante por el estudio de cáncer renal y a Álvaro Lladser por dirigir el grupo.\n\nTambién agradecemos a nuestros colaboradores de la Universidad de Chile por el acceso al Cytek Aurora, y a ANID Basal, FONDECYT y FONDEQUIP por el financiamiento.\n\nMuchas gracias por su atención. Con gusto respondo sus preguntas."
    ],
    "cues": {
      "en": [{}],
      "es": [{}]
    }
  }
};
