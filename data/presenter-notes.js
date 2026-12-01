// Generated for 17-slide ASOCHIN 2026 deck (4-act unbroken narrative + exact EN/ES click parity)
window.DECK_NOTES = {
  "s-title": {
    "summary": {
      "en": "FlowCV runs multiparameter flow cytometry analysis end to end and keeps data, decisions, and figures linked in one open platform.",
      "es": "FlowCV integra el análisis de citometría multiparamétrica de principio a fin, conectando datos, decisiones y figuras en una sola plataforma abierta."
    },
    "en": [
      "Good afternoon, everyone.\n\nToday, I would like to introduce FlowCV, an open, free-for-academia software platform we are developing to integrate the analysis of high-dimensional flow cytometry data, from raw spectral files all the way to traceable biological figures."
    ],
    "es": [
      "Buenas tardes a todos. Soy Sergio Hernández.\n\nHoy les presento FlowCV, una plataforma abierta y gratuita para la academia que integra el análisis de citometría de flujo de alta dimensión, conectando datos, decisiones analíticas y figuras biológicas en un solo flujo."
    ]
  },
  "s-spec": {
    "summary": {
      "en": "Spectral unmixing decomposes a 64-detector mixed signal into one clean intensity per marker; FlowCV supports conventional panels too, here we focus on spectral.",
      "es": "El unmixing espectral descompone la señal mezclada de 64 detectores en una intensidad limpia por marcador; FlowCV también soporta convencional, pero hoy nos enfocamos en espectral."
    },
    "en": [
      "Spectral flow cytometry expands how many markers we can measure per cell by capturing each cell's full emission spectrum.\n\nHere is one real T cell from a clear cell renal cell carcinoma tumor measured across sixty-four detectors: what the cytometer records is a single mixed fluorescence curve.",
      "Using single-stain controls, we obtain the pure reference signature of every fluorophore in the panel: here, eighteen reference signatures plus autofluorescence.",
      "Spectral unmixing mathematically decomposes that mixed curve into one clean intensity per fluorophore, colored here by each dye's real emission spectrum.",
      "This allows far more markers in a single tube while modeling autofluorescence explicitly.\n\nFlowCV handles conventional flow cytometry panels too, but today we focus on spectral cytometry.",
      "Expanding what we measure shifts the bottleneck from acquisition to analysis, creating three concrete challenges: phenotypic complexity, high-volume data and reuse, and method integration. Let's examine the first challenge."
    ],
    "es": [
      "La citometría espectral amplía cuántos marcadores podemos medir por célula al capturar el espectro completo de emisión.\n\nAquí vemos una célula T real de un tumor renal medida en sesenta y cuatro detectores: lo que registra el equipo es una sola curva mezclada.",
      "Con los controles de tinción individual obtenemos la firma de referencia pura de cada fluoróforo del panel: aquí, dieciocho firmas de referencia más autofluorescencia.",
      "El unmixing espectral descompone matemáticamente esa señal mezclada en una intensidad limpia por fluoróforo, coloreada aquí según el espectro real de emisión de cada colorante.",
      "Así medimos muchos más marcadores en un solo tubo e incorporamos la autofluorescencia como señal propia.\n\nFlowCV también soporta citometría convencional, pero hoy nos enfocamos en espectral.",
      "Medir más parámetros traslada el cuello de botella desde la adquisición hacia el análisis, generando tres desafíos: complejidad fenotípica, grandes volúmenes y reutilización de datos, e integración de métodos. Veamos el primero."
    ]
  },
  "s-dims": {
    "summary": {
      "en": "Even 17 markers generate 136 pairwise 2D plots (overflowing a screen), and 50 markers jump to 1,225, making manual 2D inspection blind to anything outside our starting hypothesis.",
      "es": "Solo 17 marcadores ya generan 136 gráficos 2D (que desbordan la pantalla) y 50 marcadores escalan a 1.225: mucha información, pero muy poca capacidad de ver más allá de nuestra pregunta biológica inicial."
    },
    "en": [
      "First: phenotypic complexity.\n\nHere are all seventeen markers from just one unmixed and compensated renal tumor sample plotted pairwise: one hundred thirty-six 2D plots that literally overflow the screen. Even on a modest spectral panel, inspecting every pair by eye is already impossible, so manual gating typically inspects only three to six pairs.",
      "And as panels have grown from one or two markers in the 1970s, to seventeen markers and one hundred thirty-six plots, all the way to fifty markers today, the number of possible 2D plots jumps quadratically (n times n minus one over two) to one thousand two hundred twenty-five views per sample. Our entire seventeen-marker panel is only eleven percent of that wall.",
      "The consequence is clear: we collect massive single-cell information, yet sequential 2D plots leave us with very little capacity to see beyond our initial biological question. To explore the full panel objectively, we need multidimensional analysis. Now let's look at the second challenge: scale and data reuse."
    ],
    "es": [
      "Primero: la complejidad fenotípica.\n\nAquí graficamos de a pares los diecisiete marcadores de una sola muestra de tumor renal ya compensada: son ciento treinta y seis gráficos 2D que literalmente desbordan la pantalla. Incluso en un panel moderado ya es imposible revisar cada combinación a ojo, y el gating manual suele mirar apenas tres a seis pares.",
      "Y a medida que los paneles pasaron de uno o dos marcadores en los años setenta, a diecisiete marcadores con ciento treinta y seis gráficos, hasta cincuenta marcadores hoy, las combinaciones 2D explotan cuadráticamente (n por n menos uno dividido en dos), llegando a mil doscientos veinticinco gráficos por muestra. Todo nuestro panel de diecisiete marcadores representa apenas el once por ciento de esa matriz.",
      "El mensaje es directo: generamos muchísima información, pero con gráficos 2D secuenciales tenemos muy poca capacidad de ver más allá de nuestra pregunta biológica inicial. Necesitamos análisis multidimensional. Pasemos ahora al segundo desafío: volumen de datos y reutilización."
    ]
  },
  "s-gold": {
    "summary": {
      "en": "Cytometry labs accumulate thousands of files and millions of cells; scaling to big cohorts and reusing studies requires keeping .fcs, .wsp, and analytical context linked.",
      "es": "Los laboratorios acumulan miles de archivos y millones de células; escalar a grandes cohortes y reutilizar estudios exige conservar .fcs, .wsp y el contexto analítico conectados."
    },
    "en": [
      "The second analytical challenge is data volume and reuse.\n\nEven a single active immunology lab accumulates thousands of FCS files and hundreds of millions of cells over a few years: big cytometry data that is hard to process consistently across cohorts.",
      "Raw FCS files preserve the fluorescence measurements, but analyzing large volumes, or revisiting them years later, requires keeping the scaling, gating workspaces such as .wsp files, and population annotations linked to the data.",
      "This rapid accumulation also creates real infrastructure pressure: FlowRepository recently had to temporarily suspend new uploads due to storage limits.",
      "Large meta-analyses like the 10,000 Immunomes project show what becomes possible when published cohorts can be analyzed together at scale, provided we preserve the .fcs files, .wsp workspaces, and full analytical context. That brings us to the third challenge."
    ],
    "es": [
      "El segundo desafío es el gran volumen de datos y su reutilización.\n\nIncluso un solo laboratorio activo acumula fácilmente miles de archivos FCS y cientos de millones de células en pocos años: grandes volúmenes difíciles de analizar y comparar de forma consistente.",
      "Los archivos FCS guardan las mediciones crudas, pero escalar el análisis o reutilizar cohortes exige conservar juntos la transformación, los archivos .wsp de gates y las anotaciones.",
      "Esta acumulación también tensiona la infraestructura pública: recientemente FlowRepository debió suspender temporalmente la carga de nuevos experimentos por límites de almacenamiento.",
      "Proyectos como 10,000 Immunomes demuestran el potencial de analizar grandes volúmenes y reutilizar cohortes publicadas, siempre que conservemos los .fcs, .wsp y todo el contexto analítico. Esto nos lleva al tercer desafío."
    ]
  },
  "s-gap": {
    "summary": {
      "en": "Splitting analysis across paid licenses (SpectroFlo, FlowJo, OMIQ, GraphPad Prism) or disconnected scripts breaks traceability; FlowCV unifies everything free for academia.",
      "es": "Dividir el análisis entre varias licencias pagas (SpectroFlo, FlowJo, OMIQ, GraphPad Prism) o scripts separados rompe la trazabilidad; FlowCV unifica todo gratis para la academia."
    },
    "en": [
      "Keeping analytical context connected is difficult when one experiment hops across multiple commercial programs.\n\nIn our original study, we used SpectroFlo for unmixing, FlowJo for gating, and OMIQ for UMAP and FlowSOM, meaning a lab pays for two or three separate commercial licenses every year.",
      "Open-source alternatives exist for every individual stage, such as Honeychrome, flowCore, CATALYST, and FlowSOM, but combining them requires programming skills and ongoing pipeline maintenance.",
      "And in both routes, statistics and publication figures usually move into yet another tool like GraphPad Prism (another paid license), Excel, matplotlib, or ggplot2, breaking the direct link between the figure and the decisions behind it.",
      "This is why we built FlowCV: one open graphical workflow, free for academia, connecting .fcs and .wsp import, spectral unmixing, gating, batch correction, clustering, statistics, and linked publication figures.\n\nLet's test this end to end on a real cancer immunology study."
    ],
    "es": [
      "Mantener conectado el contexto analítico es muy difícil cuando un experimento salta entre programas comerciales.\n\nEn nuestro estudio original usamos SpectroFlo para unmixing, FlowJo para gating y OMIQ para UMAP y FlowSOM, lo que obliga a pagar dos o tres licencias comerciales cada año.",
      "Existen excelentes herramientas abiertas para cada etapa, como Honeychrome, flowCore, CATALYST y FlowSOM, pero combinarlas requiere programar y mantener scripts separados.",
      "Además, en ambas rutas, la estadística y las figuras suelen pasar a otro software pago como GraphPad Prism, o a Excel, ggplot2 o matplotlib, rompiendo el vínculo directo entre la figura final y las decisiones previas.",
      "Esa es la motivación de FlowCV: un solo flujo gráfico abierto y gratuito para la academia que conecta .fcs y .wsp, unmixing espectral, gating, corrección de batch, clustering, estadística y figuras enlazadas.\n\nPongámoslo a prueba en un estudio real de inmunooncología."
    ]
  },
  "s-rcc": {
    "summary": {
      "en": "Our test case is 6 ccRCC patients with paired blood and tumor (12 samples, 138k T cells, 17 markers), originally analyzed with SpectroFlo, FlowJo, and OMIQ.",
      "es": "Nuestro caso de prueba son 6 pacientes con ccRCC con sangre y tumor pareados (12 muestras, 138 mil células T, 17 marcadores), analizados originalmente en SpectroFlo, FlowJo y OMIQ."
    },
    "en": [
      "We revisited a spectral cytometry cohort from our laboratory studying T-cell heterogeneity in clear cell renal cell carcinoma.\n\nSix patients each contributed paired peripheral blood and tumor samples at surgery: twelve samples and 138,024 T cells in total, keeping each patient as the biological unit.",
      "Our seventeen-marker panel covers T-cell lineage, memory, tissue residence, exhaustion, regulation, cytotoxicity, and proliferation across T-cell subsets.",
      "In the original 2025 analysis led by Catalina Bustamante, fresh surgical samples from Hospital Barros Luco Trudeau were processed, acquired on a Cytek Aurora, and analyzed across SpectroFlo, FlowJo, and OMIQ.\n\nNow let's open this cohort inside FlowCV."
    ],
    "es": [
      "Reanalizamos una cohorte de citometría espectral de nuestro laboratorio sobre heterogeneidad de células T en carcinoma renal de células claras.\n\nSeis pacientes aportaron sangre periférica y tumor pareados en cirugía: doce muestras y 138.024 células T, manteniendo al paciente como unidad biológica.",
      "El panel de diecisiete marcadores cubre linaje, memoria, residencia tisular, agotamiento, regulación, citotoxicidad y proliferación en distintos subtipos T.",
      "En el análisis original de 2025 liderado por Catalina Bustamante, las muestras del Hospital Barros Luco Trudeau fueron procesadas, medidas en un Cytek Aurora y analizadas en SpectroFlo, FlowJo y OMIQ.\n\nAbramos ahora esta cohorte directamente en FlowCV."
    ]
  },
  "s-workflow": {
    "summary": {
      "en": "FlowCV loads raw .fcs or FlowJo .wsp files into one complete connected graph, from Spectral Unmixing and Batch Correction all the way to linked figures.",
      "es": "FlowCV carga archivos .fcs crudos o .wsp de FlowJo en un flujo completo conectado, desde Spectral Unmixing y Batch Correction hasta las figuras enlazadas."
    },
    "en": [
      "Here is the complete ccRCC workflow already loaded in FlowCV, starting directly from raw .fcs files or FlowJo .wsp workspaces, with all eight analytical stages connected in one canvas.",
      "Upstream, Spectral Unmixing, arcsinh scaling, and Batch Correction are explicit modules that record every chosen method and parameter.",
      "Downstream, UMAP embedding, FlowSOM clustering, population review, and Figure Studio stay directly linked to those upstream decisions.\n\nLet's open the two critical preprocessing modules in detail: first Spectral Unmixing, then Batch Correction."
    ],
    "es": [
      "Aquí vemos el flujo completo del estudio renal ya cargado en FlowCV, partiendo desde archivos .fcs crudos o workspaces .wsp de FlowJo, con los ocho módulos conectados en un solo lienzo.",
      "Aguas arriba, Spectral Unmixing, escalado arcsinh y Batch Correction operan como módulos explícitos que guardan cada método y parámetro.",
      "Aguas abajo, UMAP, FlowSOM, revisión de poblaciones y Figure Studio permanecen enlazados al mismo origen.\n\nEntremos ahora a los dos módulos clave de preprocesamiento: primero Spectral Unmixing y luego Batch Correction."
    ]
  },
  "s-unmixing": {
    "summary": {
      "en": "FlowCV's Spectral Unmixing Studio streamlines setup to 2 focused methods (FlowCV reference windows + AF, tested here, and Honeychrome), validates reference spectra QC, and resolves CD45RO vs CX3CR1 cleanly across 3 real ccRCC patients.",
      "es": "Spectral Unmixing Studio enfoca la interfaz en 2 métodos (FlowCV ventanas de referencia + AF, evaluado aquí, y Honeychrome), valida firmas espectrales y resuelve limpiamente CD45RO vs CX3CR1 en 3 pacientes reales de ccRCC."
    },
    "en": [
      "Inside FlowCV's streamlined Spectral Unmixing Studio, users choose between two focused, validated methods: FlowCV reference windows with median estimation (the method we evaluated across all twelve ccRCC samples) and Honeychrome reference.\n\nAll sixty-four Cytek Aurora detectors, single-stain controls, and autofluorescence extraction stay configured inside one reproducible module.",
      "Before applying the matrix, the Result diagnostics panel validates all reference signatures across the sixty-four detectors, showing the normalized Reference Spectra Overlay alongside the Signature Similarity Matrix, with zero outputs flagged for review and zero very similar pairs.",
      "Now look at the real biological Before-and-After for CD45RO versus CX3CR1 across three independent ccRCC patients from our cohort, rendered directly in FlowCV's density plot style.\n\nAcross Patient 1, Patient 2, and Patient 3, the raw peak detectors V13-A and V15-A show strong forty-five-degree diagonal spillover with correlations between zero point seven four and zero point eight three. Applying FlowCV's spectral unmixing consistently collapses that spillover into clean ninety-degree orthogonal CD45RO and CX3CR1 populations in every patient.\n\nWith clean unmixed channels ready, let's examine Batch Correction."
    ],
    "es": [
      "Dentro del Spectral Unmixing Studio renovado de FlowCV, enfocamos la interfaz en dos métodos validados: FlowCV ventanas de referencia por mediana (el que evaluamos en las doce muestras reales de ccRCC) y Honeychrome de referencia.\n\nLos sesenta y cuatro detectores del Cytek Aurora, los controles single-stain y la extracción de autofluorescencia quedan guardados dentro de un solo módulo reproducible.",
      "Antes de aplicar la matriz, el panel de diagnósticos Result valida las firmas de referencia en los sesenta y cuatro detectores, mostrando en paralelo el overlay de firmas normalizadas y la matriz de similitud coseno, sin canales por revisar ni pares críticamente similares.",
      "Ahora veamos el antes y después real de CD45RO versus CX3CR1 en tres pacientes independientes de nuestra cohorte renal, con el estilo de gráficos de densidad de FlowCV.\n\nEn el Paciente 1, Paciente 2 y Paciente 3, los detectores crudos V13-A y V15-A presentan un fuerte spillover diagonal a cuarenta y cinco grados con correlaciones entre cero coma setenta y cuatro y cero coma ochenta y tres. Al aplicar el unmixing espectral de FlowCV, en los tres pacientes las poblaciones CD45RO y CX3CR1 se resuelven limpiamente en ejes ortogonales a noventa grados.\n\nCon las señales ya resueltas limpiamente, pasemos a la corrección de efecto batch."
    ]
  },
  "s-batch": {
    "summary": {
      "en": "One FlowCV workflow grows linearly and branches across 6 batch, 8 embedding, and 4 clustering methods without duplicating files, replicating our 2025 fragmented SpectroFlo + FlowJo + OMIQ CD8 tumor analysis (12/12 populations, r = 0.999).",
      "es": "Un solo workflow de FlowCV crece linealmente y se ramifica en 6 métodos de batch, 8 de embedding y 4 de clustering sin duplicar archivos, replicando nuestro pipeline fragmentado de 2025 en SpectroFlo + FlowJo + OMIQ (12/12 poblaciones CD8, r = 0,999)."
    },
    "en": [
      "Next is Batch Correction and parallel workflow branching. Notice how FlowCV grows linearly from left to right while opening parallel branches inside one workflow, without ever duplicating your FCS files.\n\nFrom one shared scaled input, you can compare six real batch correction methods (MNN, CyCombine, Harmony, CytoNorm, gaussNorm, and fdaNorm), eight embedding algorithms (UMAP, t-SNE, TriMap, EmbedSOM, Isomap, PaCMAP, PHATE, and PCA), and four clustering methods (FlowSOM, SPADE, PhenoGraph, and PARC). Here we branched MNN, CyCombine, and Harmony side by side, each growing cleanly into UMAP and FlowSOM.",
      "Now look directly at what happens when we run this entire CD8 tumor pipeline from raw FCS files from scratch inside FlowCV on the left, versus our original 2025 fragmented pipeline across SpectroFlo, FlowJo, and OMIQ on the right, using the exact same shared twelve-population legend.\n\nVisually and quantitatively, they are practically identical: FlowCV recovers all twelve out of twelve high-resolution tumor CD8 populations across all 36,894 cells and six tumors, with median marker-profile correlation r equals zero point nine nine nine, population abundance correlation r equals zero point nine nine nine (median difference of only zero point four percentage points), and six out of six patients agreeing in blood versus tumor direction.\n\nWith our pipeline replicated end to end, let's explore the full ccRCC T-cell biology."
    ],
    "es": [
      "El siguiente paso muestra cómo FlowCV crece linealmente de izquierda a derecha mientras abre ramas paralelas en el mismo workflow, sin duplicar jamás tus archivos FCS.\n\nDesde una sola entrada escalada puedes comparar seis métodos reales de corrección de batch (MNN, CyCombine, Harmony, CytoNorm, gaussNorm y fdaNorm), ocho métodos de embedding (UMAP, t-SNE, TriMap, EmbedSOM, Isomap, PaCMAP, PHATE y PCA) y cuatro métodos de clustering (FlowSOM, SPADE, PhenoGraph y PARC). Aquí probamos MNN, CyCombine y Harmony en paralelo, avanzando cada rama a UMAP y FlowSOM.",
      "Y miremos el resultado directo: a la izquierda, las células CD8 tumorales hechas desde cero en un solo workflow de FlowCV partiendo de archivos FCS crudos; a la derecha, el mismo análisis hecho en 2025 de forma fragmentada en SpectroFlo, FlowJo y OMIQ, con exactamente la misma leyenda compartida de doce poblaciones.\n\nVisual y cuantitativamente es prácticamente lo mismo: recuperamos las doce de doce poblaciones CD8 tumorales en las 36.894 células y seis tumores, con correlación r igual cero coma nueve nueve nueve en perfiles de catorce marcadores y en abundancias (diferencia mediana de apenas cero coma cuatro puntos porcentuales), y seis de seis pacientes concordantes entre sangre y tumor.\n\nCon el pipeline replicado de principio a fin, exploremos ahora toda la biología T del estudio renal."
    ]
  },
  "s-rccsteps": {
    "summary": {
      "en": "Jointly clustering all 138,000 ccRCC T cells across 17 markers resolves the main blood and tumor shift: expansion of resident exhausted CD8 T cells and drop in circulating CD8 effector cells.",
      "es": "Al agrupar juntas las 138 mil células T renales con los 17 marcadores, el mayor cambio de sangre a tumor es la expansión de CD8 residentes agotadas y la caída de CD8 efectoras circulantes."
    },
    "en": [
      "Turning to our full ccRCC cohort of 138,024 T cells across all seventeen markers, FlowCV links four complementary analytical views.\n\nFirst, we inspect the transformed marker distributions and positivity thresholds across blood and tumor: for example, CD69 rises sharply from five percent in blood to sixty-two percent in tumor.",
      "Next, UMAP summarizes the global phenotypic structure while FlowSOM clusters cells jointly across all seventeen markers.",
      "Biological annotation is grounded directly in the median marker expression heatmap.\n\nWithin CD8 T cells, we resolve naive and central-memory cells, CD8 effector, effector-memory, tissue-resident, and resident exhausted populations; within CD4 T cells, we resolve naive, cytotoxic, memory, resident, and regulatory T cells.",
      "Placing paired blood and tumor medians beside each cluster makes the compartment shift unmistakable: resident exhausted CD8 T cells expand from under one percent in blood to nearly a third of tumor T cells, while circulating CD8 effector cells drop from thirty-two to five percent.\n\nNext, let's focus on the CD8 compartment and build a linked publication figure directly from these saved results."
    ],
    "es": [
      "Volviendo a nuestra cohorte renal completa de 138.024 células T y diecisiete marcadores, FlowCV conecta cuatro vistas complementarias.\n\nPrimero inspeccionamos las distribuciones transformadas y umbrales por tejido: CD69 sube de cinco por ciento en sangre a sesenta y dos por ciento en tumor.",
      "Segundo, UMAP resume la estructura fenotípica global mientras FlowSOM agrupa las células usando los diecisiete marcadores simultáneamente.",
      "La anotación biológica se sustenta directamente en este heatmap de expresión mediana por marcador.\n\nEn CD8 distinguimos vírgenes y memoria central, CD8 efectoras, memoria efectora, residentes y residentes agotadas; en CD4 distinguimos vírgenes, citotóxicas, memoria, residentes y Treg.",
      "Al mostrar las medianas pareadas de sangre y tumor junto a cada clúster, el cambio es evidente: las CD8 residentes agotadas pasan de menos de uno por ciento en sangre a casi un tercio de las T tumorales, mientras las CD8 efectoras circulantes bajan de treinta y dos a cinco por ciento.\n\nAhora enfoquémonos en CD8 para armar una figura multipanel directamente desde estos resultados."
    ]
  },
  "s-figure": {
    "summary": {
      "en": "Multi-panel CD8 figures are composed directly from saved FlowCV outputs; visual edits via the Figure assistant format 21+ plots at once without ever altering underlying data.",
      "es": "Las figuras multipanel de CD8 se arman directamente desde resultados guardados; el Figure assistant edita más de 21 gráficos a la vez sin alterar jamás los datos subyacentes."
    },
    "en": [
      "Inside Figure Studio, we assemble all three linked CD8 panels on one publication page directly from saved FlowCV outputs (UMAP by patient and per-sample composition in A, median marker profiles in B, and the shared blood and tumor cell map together with pooled tissue composition in C), without exporting tables to external plotting software.",
      "Now watch the Figure assistant in action: users describe visual styling edits in natural language, such as hiding axis ticks in panel C, switching panel B to Magma, relabeling colorbars, or formatting all twenty-one CD8 scatterplots in one request, inspecting every proposed change before applying it.",
      "Crucially, styling never alters a single cell, median, or count: all twenty-one plots stay traceable to the saved analysis and export directly to PNG, SVG, or PDF.\n\nNow let's examine the CD8 differentiation trajectory in three dimensions."
    ],
    "es": [
      "En Figure Studio armamos los tres paneles enlazados de CD8 directamente desde los resultados guardados (UMAP y composición por paciente en A, perfiles de expresión por marcador en B, y el mapa celular compartido de sangre y tumor junto con la composición tisular en C), sin exportar tablas a otro programa.",
      "Veamos ahora el Figure assistant en acción: el usuario describe ajustes estéticos en lenguaje natural, como ocultar valores de ejes en C, cambiar B a Magma, rotular extremos o formatear veintiún gráficos en una sola orden, revisando cada cambio antes de aplicarlo.",
      "Lo fundamental es que editar la apariencia nunca toca los datos subyacentes: los veintiún gráficos permanecen vinculados al análisis y se exportan directo en PNG, SVG o PDF.\n\nExploremos ahora la trayectoria de agotamiento CD8 en tres dimensiones."
    ]
  },
  "s-rccres": {
    "summary": {
      "en": "A rotating 3D CD8 UMAP makes the inferred naive-to-exhausted differentiation trajectory intuitive to inspect without visual clutter.",
      "es": "El UMAP 3D giratorio de células CD8 permite explicar con claridad la trayectoria inferida desde vírgenes hasta residentes agotadas sin recargar la pantalla."
    },
    "en": [
      "Here we focus comfortably on the CD8 T-cell compartment on this rotating 3D UMAP, colored by Slingshot inferred pseudotime from early naive to late tumor-resident exhausted states.\n\nGiving the 3D embedding full stage makes the biological progression immediately clear: starting at CCR7 and TCF-1 positive naive and progenitor cells, advancing through PD-1 and CD69 activation and tissue residence, and culminating in the TIM-3, CD39, and Ki-67 positive exhausted proliferating state enriched in the renal tumor.\n\nFinally, let's bring all layers of this 3D landscape together in one interactive view."
    ],
    "es": [
      "Aquí nos concentramos cómodamente en este UMAP 3D giratorio de células T CD8 coloreado por pseudotiempo inferido con Slingshot, desde estados vírgenes hasta residentes agotadas en tumor.\n\nDarle todo el protagonismo al 3D permite seguir con claridad la progresión: partiendo en células vírgenes y progenitoras CCR7⁺ TCF-1⁺, avanzando hacia activación y residencia tisular con PD-1 y CD69, hasta culminar en el estado tumoral agotado y proliferativo TIM-3⁺ CD39⁺ Ki-67⁺.\n\nPara cerrar el estudio renal, integremos todas estas capas en un explorador 3D interactivo."
    ]
  },
  "s-ctend": {
    "summary": {
      "en": "One interactive in-browser 3D explorer links phenotype, tissue origin, pseudotime, and individual markers on all 68,936 annotated CD8 T cells.",
      "es": "Un explorador 3D interactivo en el navegador vincula fenotipo, tejido, pseudotiempo y marcadores individuales sobre las mismas 68.936 células T CD8 anotadas."
    },
    "en": [
      "We close the ccRCC reanalysis with this interactive 3D explorer covering all 68,936 clustered CD8 T cells.\n\nRather than looking at static plots in isolation, we can switch seamlessly across annotated cell types (including effector and resident exhausted subsets), tissue origin comparing blood and tumor, inferred pseudotime with Slingshot trajectories overlaid, or any individual marker directly on the same cells.\n\nBefore showing how your lab can access FlowCV today, let me highlight six capabilities built into FlowCV that you will not find in any other commercial or open-source cytometry software."
    ],
    "es": [
      "Cerramos el estudio renal con este explorador 3D interactivo sobre las 68.936 células T CD8 agrupadas.\n\nEn lugar de vistas estáticas aisladas, podemos alternar en vivo entre fenotipo anotado (incluyendo efectoras y residentes agotadas), tejido de origen comparando sangre y tumor, pseudotiempo inferido con las trayectorias de Slingshot superpuestas, o cualquier marcador individual sobre las mismas células.\n\nAntes de mostrar cómo acceder hoy a FlowCV, quiero resumir seis capacidades ya operativas en FlowCV que no existen en ningún otro software de citometría, ni comercial ni gratuito."
    ]
  },
  "s-unique": {
    "summary": {
      "en": "Six production capabilities unique to FlowCV: native MCP server for AI agents, diff-reviewed NL/voice figure assistant, live synced dual-screen web studios, interactive 3D HTML + orbit MP4 + Prism .pzfx export, cryptographic stale-output blocking + portable .fcv bundles, and parallel multi-method benchmarking (2 unmixing, 6 batch, 8 embedding, 4 clustering, 6 trajectories) with FlowJo .wsp & Gating-by-Example.",
      "es": "Seis capacidades exclusivas de FlowCV ya en producción: servidor MCP nativo para agentes IA, asistente de figuras por texto/voz con revisión previa sin tocar datos, estudios web sincronizados en doble pantalla, exportación 3D HTML interactivo + video MP4 + Prism .pzfx, bloqueo criptográfico de salidas obsoletas + paquetes portables .fcv, y comparación en paralelo (2 unmixing, 6 batch, 8 embedding, 4 clustering y 6 trayectorias 3D) con importación .wsp y Gating-by-Example."
    },
    "en": [
      "Beyond reproducing commercial benchmarks on real ccRCC data, FlowCV introduces six production capabilities not found in FlowJo, OMIQ, Cytobank, FCS Express, SpectroFlo, or existing free tools.\n\nFirst, AI and modern ergonomics: FlowCV is the first cytometry platform with a native Model Context Protocol (MCP) server exposing sixteen OAuth-scoped tools so ChatGPT, Claude, or lab agents can inspect datasets, QC reports, and draft workflows while enforcing human review. Second, our natural language and voice Figure Assistant batch-styles twenty or more linked plots at once through a Current-to-Proposed diff table without ever mutating underlying cells or statistics. Third, browser-native live dual-screen studios automatically detect an external monitor so you can keep the workflow graph on Screen 1 while gating, unmixing, or inspecting FlowSOM trees live on Screen 2.",
      "Second, publication export, reproducibility, and open breadth: directly from Figure Studio, FlowCV exports self-contained interactive 3D HTML compositions that any reviewer can rotate with zero software install, alongside 3D orbit MP4 videos, editable PowerPoint slides, and native GraphPad Prism .pzfx files.\n\nUnder the hood, cryptographic DAG lineage blocks reuse of stale outputs whenever a cofactor, gate, or matrix changes, recomputes only affected branches, and packs data, workflow, and saved results into one portable .fcv bundle.\n\nFinally, users can benchmark two focused spectral unmixing routes, six batch-correction methods, eight embeddings, four clustering methods, and six 3D trajectory engines (Slingshot, PAGA, VIA, CytoTree, Wishbone, and Wanderlust) in parallel branches without duplicating FCS files, while importing FlowJo .wsp workspaces natively and propagating manual gates with Gating-by-Example.",
      "None of the existing commercial or open cytometry suites brings these capabilities together, yet all six are already live in FlowCV today, completely free for academia and self-hostable via Docker.\n\nHere is how your laboratory can open FlowCV right now."
    ],
    "es": [
      "Más allá de igualar los referentes comerciales en datos reales de ccRCC, FlowCV incorpora seis capacidades ya en producción que no existen en FlowJo, OMIQ, Cytobank, FCS Express, SpectroFlo ni herramientas gratuitas.\n\nPrimero, IA y ergonomía moderna: FlowCV es la primera plataforma de citometría con servidor MCP nativo (dieciséis herramientas vía OAuth2) para conectar ChatGPT, Claude o agentes de laboratorio a datasets, QC y borradores de flujos, manteniendo siempre la revisión humana. Segundo, el Figure Assistant por texto y voz formatea en bloque más de veinte gráficos vinculados mediante una tabla de cambios revisable sin tocar nunca células ni estadísticas. Tercero, los estudios web en doble pantalla sincronizada detectan un monitor externo para dejar el flujo en la Pantalla 1 mientras haces gating, unmixing o revisas árboles SOM en vivo en la Pantalla 2.",
      "En exportación, reproducibilidad y amplitud abierta: desde Figure Studio exportamos composiciones 3D en HTML interactivo autocontenido (que cualquier revisor puede rotar en su navegador sin instalar nada), videos orbitales 3D en MP4, diapositivas editables .pptx y tablas nativas de GraphPad Prism .pzfx.\n\nBajo el capó, el linaje criptográfico bloquea salidas obsoletas ante cualquier cambio de cofactor, gate o matriz, recalcula solo las ramas afectadas y empaqueta datos, flujo y resultados en un solo archivo portable .fcv.\n\nAdemás, permite comparar dos métodos enfocados de unmixing, seis de corrección de batch, ocho de embedding, cuatro de clustering y seis motores de trayectorias 3D (Slingshot, PAGA, VIA, CytoTree, Wishbone y Wanderlust) en ramas paralelas sin duplicar FCS, importando archivos .wsp de FlowJo y propagando gates con Gating-by-Example.",
      "Ninguna suite comercial ni abierta reúne estas capacidades; las seis ya están funcionando hoy en FlowCV, gratis para la academia y desplegables localmente con Docker.\n\nAsí puede acceder hoy mismo su laboratorio."
    ]
  },
  "s-access": {
    "summary": {
      "en": "FlowCV is free on the web with an institutional academic email, self-hostable via Docker, and coming soon as an offline Windows 11 installer.",
      "es": "FlowCV es gratuito en la web con correo académico, autohospedable con Docker y próximamente disponible como instalador offline para Windows 11."
    },
    "en": [
      "FlowCV adapts to different laboratory infrastructures.\n\nFirst, the web platform hosted by Fundación Ciencia & Vida is open and free for academia: scan this QR code or visit apps.cienciavida.org/flowcv, sign in with your institutional email, and start analyzing FCS files immediately, with over one hundred thirty Chilean institutions and three thousand institutions worldwide already enabled.",
      "Second, laboratories or cytometry cores that require local data governance can deploy FlowCV on their own servers using Docker.",
      "Third, we are developing a standalone Windows 11 desktop installer bundling Python, R, and the local database for completely offline work.\n\nLet me summarize the main takeaways and our next priorities."
    ],
    "es": [
      "FlowCV se adapta a distintas necesidades de infraestructura.\n\nPrimero, la plataforma web alojada en Fundación Ciencia & Vida es gratuita para la academia: con este enlace o código QR y un correo institucional verificado obtienen una cuenta de analista gratuita, con más de ciento treinta instituciones chilenas y tres mil en veintiún países ya habilitadas.",
      "Segundo, laboratorios o unidades de citometría que necesiten control local total sobre sus datos pueden desplegar FlowCV en su propio servidor con Docker.",
      "Tercero, estamos desarrollando un instalador independiente para Windows 11 que incluye Python, R y la base de datos para trabajar sin conexión.\n\nResumamos las conclusiones y próximos pasos."
    ]
  },
  "s-concl": {
    "summary": {
      "en": "FlowCV connects data, analytical decisions, and biological interpretation in one open workflow. Next: training courses, immunology community input, and new scientist-driven features.",
      "es": "FlowCV conecta datos, decisiones analíticas e interpretación biológica en un solo flujo abierto; próximos pasos: cursos de formación, aportes de la comunidad inmunológica y nuevas funciones para el quehacer científico."
    },
    "en": [
      "To summarize, FlowCV addresses the analytical bottleneck of high-dimensional flow cytometry through four contributions: integrated methods from spectral unmixing and batch correction to clustering and figures; recorded parameters with dependency tracking that blocks stale outputs; shared analytical context across datasets and exports; and free institutional access for research and teaching without requiring coding.",
      "Looking ahead, our next steps focus on three community-driven pillars: creating hands-on training courses to teach FlowCV workflows across research and teaching labs, gathering direct input from the immunology community to guide methods and usability, and building new analytical features tailored to the daily work of scientists.\n\nFinally, I would like to acknowledge the people and institutions behind this work."
    ],
    "es": [
      "En resumen, FlowCV responde al cuello de botella analítico de la citometría de alta dimensión mediante cuatro aportes: métodos integrados desde unmixing y corrección de batch hasta clustering y figuras; registro de parámetros con control de dependencias que bloquea salidas obsoletas; contexto analítico compartido en workspaces y exportaciones; y acceso académico gratuito para investigación y docencia sin necesidad de programar.",
      "Nuestros próximos pasos se enfocan en tres ejes: generar cursos prácticos para enseñar el uso de FlowCV en investigación y docencia, recibir aportes directos de la comunidad de inmunólogos para priorizar métodos y paneles, e incorporar nuevas funciones pensadas específicamente para el quehacer diario de un científico.\n\nFinalmente, quiero agradecer al equipo e instituciones que hicieron posible este trabajo."
    ]
  },
  "s-ack": {
    "summary": {
      "en": "Acknowledgements: patients, team, institutions, and funding.",
      "es": "Agradecimientos: pacientes, equipo, instituciones y financiamiento."
    },
    "en": [
      "First, I want to thank the patients of Hospital Barros Luco Trudeau who generously donated their blood and tumor samples to science.\n\nI thank our team at the Immunoncology Laboratory at Centro Ciencia & Vida and Universidad San Sebastián (especially Catalina Bustamante for the ccRCC study and Alvaro Lladser for leading the group), as well as our collaborators at Universidad de Chile for access to the Cytek Aurora, and ANID Basal, FONDECYT, and FONDEQUIP for funding.\n\nThank you very much for your attention, and I am happy to take questions."
    ],
    "es": [
      "Primero, agradezco profundamente a las y los pacientes del Hospital Barros Luco Trudeau que donaron sus muestras de sangre y tumor a la ciencia.\n\nAgradezco a nuestro equipo del Laboratorio de Inmunooncología del Centro Ciencia & Vida y la Universidad San Sebastián (especialmente a Catalina Bustamante por el estudio renal y a Álvaro Lladser por liderar el grupo), al Laboratorio de Inmunología de la Universidad de Chile por el acceso al Cytek Aurora, y a ANID Basal, FONDECYT y FONDEQUIP por el financiamiento.\n\nMuchas gracias. Con gusto respondo sus preguntas."
    ]
  }
};
