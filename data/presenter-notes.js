// Generated for 17-slide ASOCHIN 2026 deck (4-act unbroken narrative + exact EN/ES click parity)
window.DECK_NOTES = {
  "s-title": {
    "summary": {
      "en": "FlowCV runs multiparameter flow cytometry analysis end to end and keeps data, decisions, and figures linked in one open platform.",
      "es": "FlowCV integra el análisis de citometría multiparamétrica de principio a fin, conectando datos, decisiones y figuras en una sola plataforma abierta."
    },
    "en": [
      "Good afternoon, everyone.\n\nToday, I would like to introduce FlowCV, an open, free-for-academia software platform we are developing to integrate the analysis of high-dimensional flow cytometry data—from raw spectral files all the way to traceable biological figures."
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
      "Spectral flow cytometry expands how many markers we can measure per cell by capturing each cell's full emission spectrum.\n\nHere is one real T cell from a clear cell renal cell carcinoma tumor measured across sixty-four detectors—what the cytometer records is a single mixed fluorescence curve.",
      "Using single-stain controls, we obtain the pure reference signature of every fluorophore in the panel—here, eighteen reference signatures plus autofluorescence.",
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
      "en": "Classic 2D memory gates group distinct functional states under one label—97% of exhausted CD8 T cells sit inside effector memory—calling for multidimensional analysis.",
      "es": "Las compuertas clásicas de memoria agrupan estados funcionales distintos bajo una misma etiqueta: el 97 % de las CD8 agotadas cae en memoria efectora, exigiendo análisis multidimensional."
    },
    "en": [
      "First: phenotypic complexity.\n\nHere are T cells from one renal tumor sample viewed across just seven of our seventeen markers, which already generate twenty-one possible pairwise 2D plots.",
      "A standard memory gating strategy uses only two of those twenty-one plots: CD4 versus CD8 to isolate CD8 T cells, and CCR7 versus CD45RO to define canonical naive and memory subsets.",
      "Yet when we look at additional exhaustion markers—PD-1, TIM-3, and CD39—about twenty-one percent of the CD8 T cells are triple-positive, and ninety-seven percent of them sit inside the effector-memory gate.\n\nClassic gates aren't wrong, but they only reveal what you already chose to plot.",
      "And when panels reach fifty markers, the number of possible 2D plots jumps to one thousand two hundred twenty-five.",
      "To resolve complex cellular states reliably, we need explicit criteria combined with multidimensional analysis. Now let's look at the second challenge: scale and data reuse."
    ],
    "es": [
      "Primero: la complejidad fenotípica.\n\nAquí tenemos células T de un tumor renal vistas con solo siete de los diecisiete marcadores del panel, que ya generan veintiún gráficos 2D posibles.",
      "Una estrategia estándar de memoria usa solo dos de esos veintiún gráficos: CD4 frente a CD8 para aislar CD8, y CCR7 frente a CD45RO para definir las poblaciones clásicas de memoria.",
      "Sin embargo, al mirar los marcadores de agotamiento PD-1, TIM-3 y CD39, cerca del veintiuno por ciento de las CD8 son triple positivas, y el noventa y siete por ciento cae dentro de la compuerta de memoria efectora.\n\nLas compuertas clásicas no están mal, pero solo muestran lo que uno eligió mirar.",
      "Y con paneles de cincuenta marcadores, las combinaciones posibles suben a mil doscientos veinticinco gráficos 2D.",
      "Por eso necesitamos criterios explícitos combinados con análisis multidimensional. Veamos ahora el segundo desafío: el volumen de datos y su reutilización."
    ]
  },
  "s-gold": {
    "summary": {
      "en": "Cytometry labs accumulate thousands of files and millions of cells; scaling to big cohorts and reusing studies requires keeping .fcs, .wsp, and analytical context linked.",
      "es": "Los laboratorios acumulan miles de archivos y millones de células; escalar a grandes cohortes y reutilizar estudios exige conservar .fcs, .wsp y el contexto analítico conectados."
    },
    "en": [
      "The second analytical challenge is data volume and reuse.\n\nEven a single active immunology lab accumulates thousands of FCS files and hundreds of millions of cells over a few years—big cytometry data that is hard to process consistently across cohorts.",
      "Raw FCS files preserve the fluorescence measurements, but analyzing large volumes—or revisiting them years later—requires keeping the scaling, gating workspaces such as .wsp files, and population annotations linked to the data.",
      "This rapid accumulation also creates real infrastructure pressure: FlowRepository recently had to temporarily suspend new uploads due to storage limits.",
      "Large meta-analyses like the 10,000 Immunomes project show what becomes possible when published cohorts can be analyzed together at scale—provided we preserve the .fcs files, .wsp workspaces, and full analytical context. That brings us to the third challenge."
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
      "Keeping analytical context connected is difficult when one experiment hops across multiple commercial programs.\n\nIn our original study, we used SpectroFlo for unmixing, FlowJo for gating, and OMIQ for UMAP and FlowSOM—meaning a lab pays for two or three separate commercial licenses every year.",
      "Open-source alternatives exist for every individual stage—Honeychrome, flowCore, CATALYST, FlowSOM—but combining them requires programming skills and ongoing pipeline maintenance.",
      "And in both routes, statistics and publication figures usually move into yet another tool like GraphPad Prism—another paid license—or Excel, matplotlib, or ggplot2, breaking the direct link between the figure and the decisions behind it.",
      "This is why we built FlowCV: one open graphical workflow—free for academia—connecting .fcs and .wsp import, spectral unmixing, gating, batch correction, clustering, statistics, and linked publication figures.\n\nLet's test this end to end on a real cancer immunology study."
    ],
    "es": [
      "Mantener conectado el contexto analítico es muy difícil cuando un experimento salta entre programas comerciales.\n\nEn nuestro estudio original usamos SpectroFlo para unmixing, FlowJo para gating y OMIQ para UMAP y FlowSOM, lo que obliga a pagar dos o tres licencias comerciales cada año.",
      "Existen excelentes herramientas abiertas para cada etapa —Honeychrome, flowCore, CATALYST, FlowSOM—, pero combinarlas requiere programar y mantener scripts separados.",
      "Además, en ambas rutas, la estadística y las figuras suelen pasar a otro software pago como GraphPad Prism —o a Excel, ggplot2 o matplotlib—, rompiendo el vínculo directo entre la figura final y las decisiones previas.",
      "Esa es la motivación de FlowCV: un solo flujo gráfico abierto y gratuito para la academia que conecta .fcs y .wsp, unmixing espectral, gating, corrección de batch, clustering, estadística y figuras enlazadas.\n\nPongámoslo a prueba en un estudio real de inmunooncología."
    ]
  },
  "s-rcc": {
    "summary": {
      "en": "Our test case is 6 untreated ccRCC patients with paired blood and tumor (12 samples, 138k T cells, 17 markers), originally analyzed with SpectroFlo, FlowJo, and OMIQ.",
      "es": "Nuestro caso de prueba son 6 pacientes con ccRCC sin tratamiento con sangre y tumor pareados (12 muestras, 138 mil células T, 17 marcadores), analizados originalmente en SpectroFlo, FlowJo y OMIQ."
    },
    "en": [
      "We revisited a spectral cytometry cohort from our laboratory studying T-cell heterogeneity in clear cell renal cell carcinoma.\n\nSix untreated patients each contributed paired peripheral blood and tumor samples at surgery—twelve samples and 138,024 T cells in total, keeping each patient as the biological unit.",
      "Our seventeen-marker panel covers T-cell lineage, memory, tissue residence, exhaustion, regulation, cytotoxicity, and proliferation across T-cell subsets.",
      "In the original 2025 analysis led by Catalina Bustamante, samples were acquired on a Cytek Aurora and analyzed across SpectroFlo, FlowJo, and OMIQ, resolving twenty-three T-cell clusters.\n\nNow let's open this cohort inside FlowCV."
    ],
    "es": [
      "Reanalizamos una cohorte de citometría espectral de nuestro laboratorio sobre heterogeneidad de células T en carcinoma renal de células claras.\n\nSeis pacientes sin tratamiento aportaron sangre periférica y tumor pareados en cirugía: doce muestras y 138.024 células T, manteniendo al paciente como unidad biológica.",
      "El panel de diecisiete marcadores cubre linaje, memoria, residencia tisular, agotamiento, regulación, citotoxicidad y proliferación en distintos subtipos T.",
      "En el análisis original de 2025 realizado por Catalina Bustamante, las muestras se adquirieron en un Cytek Aurora y se analizaron en SpectroFlo, FlowJo y OMIQ, identificando veintitrés clústeres.\n\nAbramos ahora esta cohorte directamente en FlowCV."
    ]
  },
  "s-workflow": {
    "summary": {
      "en": "FlowCV loads raw .fcs or FlowJo .wsp files into one complete connected graph—from Spectral Unmixing and Batch Correction all the way to linked figures.",
      "es": "FlowCV carga archivos .fcs crudos o .wsp de FlowJo en un flujo completo conectado, desde Spectral Unmixing y Batch Correction hasta las figuras enlazadas."
    },
    "en": [
      "Here is the complete ccRCC workflow already loaded in FlowCV—starting directly from raw .fcs files or FlowJo .wsp workspaces, with all eight analytical stages connected in one canvas.",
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
      "en": "FlowCV's Spectral Unmixing Studio offers 4 methods (we evaluated reference windows + AF), checks spectra & similarity QC, resolves real human ccRCC blood/tumor spillover cleanly—even two dyes sharing peak detector R7-A—and matches Cytek SpectroFlo (r = 1.000, 99.9% gates across 12/12 samples).",
      "es": "Spectral Unmixing Studio ofrece 4 métodos (evaluamos ventanas de referencia + AF), valida firmas espectrales, resuelve limpiamente muestras reales de ccRCC —incluso dos fluoróforos con el mismo detector pico R7-A— y reproduce a Cytek SpectroFlo (r = 1,000; 99,9% de gates en 12/12 muestras)."
    },
    "en": [
      "Inside FlowCV's Spectral Unmixing Studio, users can choose among four methods: FlowCV robust regression, Honeychrome reference, FlowCV reference windows with median estimation—the route we evaluated across all twelve ccRCC samples—or direct import of an existing matrix from SpectroFlo or .wsp files.\n\nAll sixty-four Cytek Aurora detectors, single-stain controls, and autofluorescence extraction stay configured inside one reproducible module.",
      "Before applying the matrix, the Result diagnostics panel validates all reference signatures across the sixty-four detectors—showing the normalized Reference Spectra Overlay alongside the Signature Similarity Matrix, with zero outputs flagged for review and zero very similar pairs.",
      "Now look at the real biological Before-and-After on stained human ccRCC blood and tumor cells from our cohort.\n\nOn the left, raw V13-A versus V15-A shows a strong forty-five-degree spillover streak between CD45RO and CX3CR1; FlowCV unmixing snaps it into crisp ninety-degree orthogonal populations.\n\nEven more striking in the center: Zombie NIR viability and CD69 APC-Cy7 share the exact same peak detector, R7-A—so raw data is a one-hundred-percent collinear straight line. FlowCV unmixing cleanly separates live CD69-positive tumor-resident T cells from dead cells, and on the right restores clean CCR7 versus CD45RO memory quadrants.",
      "Finally, comparing FlowCV's independent unmixing directly against Cytek SpectroFlo on the exact same events confirms pixel-for-pixel equivalence: Pearson r between zero point nine nine nine nine four and one point zero zero zero zero zero across these pairs, median r equals one point zero zero zero across all twenty outputs including autofluorescence, and ninety-nine point nine percent gate concordance across all twelve paired blood and tumor samples.\n\nWith clean unmixed channels validated, let's examine Batch Correction."
    ],
    "es": [
      "Dentro del Spectral Unmixing Studio de FlowCV ofrecemos cuatro métodos: regresión robusta de FlowCV, referencia Honeychrome, ventanas de referencia por mediana —el método que evaluamos en las doce muestras reales de ccRCC— o importación directa de una matriz existente desde SpectroFlo o archivos .wsp.\n\nLos sesenta y cuatro detectores del Cytek Aurora, los controles single-stain y la extracción de autofluorescencia quedan guardados dentro de un solo módulo reproducible.",
      "Antes de aplicar la matriz, el panel de diagnósticos Result valida las firmas de referencia en los sesenta y cuatro detectores, mostrando en paralelo el overlay de firmas normalizadas y la matriz de similitud coseno, sin canales por revisar ni pares críticamente similares.",
      "Ahora veamos el antes y después real directamente sobre células humanas teñidas de sangre y tumor renal de nuestra cohorte.\n\nA la izquierda, en los detectores crudos V13-A y V15-A, CD45RO y CX3CR1 forman una diagonal de spillover a cuarenta y cinco grados; tras el unmixing de FlowCV se resuelven en ejes ortogonales a noventa grados.\n\nY miren el panel central: viabilidad Zombie NIR y CD69 en APC-Cy7 comparten exactamente el mismo detector pico, R7-A, por lo que en crudo son una recta cien por ciento colineal. El unmixing espectral separa limpiamente las células T tumorales vivas CD69 positivas de las muertas, y a la derecha recupera con claridad los cuadrantes de memoria CCR7 versus CD45RO.",
      "Por último, al comparar FlowCV directamente contra la referencia de Cytek SpectroFlo sobre las exactamente mismas células, los gráficos son indistinguibles píxel a píxel: correlación de Pearson entre cero coma nueve nueve nueve nueve cuatro y uno coma cero, mediana r igual a uno coma cero en los veinte canales incluida la autofluorescencia, y noventa y nueve coma nueve por ciento de concordancia de gates en las doce muestras pareadas de sangre y tumor.\n\nCon las señales ya validadas, pasemos a la corrección de efecto batch."
    ]
  },
  "s-batch": {
    "summary": {
      "en": "FlowCV offers 8 batch methods; testing MNN, CyCombine, and Harmony in parallel preserves 6/6 paired blood-tumor shifts and matches Cata's OMIQ clusters (r = 0.91 CD8, r = 0.95 CD4).",
      "es": "FlowCV ofrece 8 métodos de corrección de batch; probando MNN, CyCombine y Harmony en paralelo preservamos los cambios en 6/6 pacientes y reproducimos los clústeres de Cata en OMIQ (r = 0,91 CD8, r = 0,95 CD4)."
    },
    "en": [
      "Next is Batch Correction. FlowCV integrates eight methods—MNN, MNN robust, fastMNN, CyCombine, Harmony, CytoNorm, gaussNorm, and fdaNorm—and lets us test alternatives in parallel branches without duplicating the dataset.\n\nHere we tested three methods side by side: MNN, CyCombine, and Harmony, each connected to its own UMAP and FlowSOM.",
      "Here is the MNN batch-correction result across all six paired ccRCC patients: inter-patient technical drift is removed while preserving the biological blood-to-tumor shifts in six out of six patients—resident exhausted CD8 T cells expand from a median of three percent in blood to forty-five percent in tumor, circulating CD8 TEMRA cells drop from seventy-two to nine percent, and CD4 Tregs rise from eight to twenty-six percent.",
      "Comparing FlowCV directly against Catalina's original OMIQ analysis confirms strong quantitative concordance: directional agreement in six out of six patients, and median cluster marker-profile correlations of r equals zero point nine one across all seventeen matched CD8 clusters and zero point nine five across all sixteen matched CD4 clusters.\n\nNow, what happens if we tune a parameter inside a workflow like this?"
    ],
    "es": [
      "El siguiente paso crítico es la corrección de efecto batch. FlowCV integra ocho métodos —MNN, MNN robust, fastMNN, CyCombine, Harmony, CytoNorm, gaussNorm y fdaNorm— y permite probar alternativas en ramas paralelas sin duplicar el dataset.\n\nAquí probamos tres en paralelo: MNN, CyCombine y Harmony, cada uno con su propio UMAP y FlowSOM.",
      "Aquí vemos el resultado obtenido con MNN en los seis pacientes pareados: se alinea el desplazamiento técnico entre pacientes preservando los cambios biológicos sangre–tumor en seis de seis pacientes. Las CD8 residentes agotadas suben de una mediana de tres a cuarenta y cinco por ciento, las CD8 TEMRA caen de setenta y dos a nueve por ciento, y las Treg suben de ocho a veintiséis por ciento.",
      "Al comparar FlowCV directamente contra el análisis original de Cata en OMIQ, la dirección coincide en seis de seis pacientes y la correlación mediana de perfiles de marcadores alcanza r igual cero coma noventa y uno en los diecisiete clústeres CD8 y cero coma noventa y cinco en los dieciséis clústeres CD4.\n\nAntes de ver la biología renal en detalle, veamos qué ocurre cuando cambiamos un parámetro dentro del flujo."
    ]
  },
  "s-deps": {
    "summary": {
      "en": "When a parameter changes, FlowCV recomputes only dependent steps, blocks outdated outputs, and produces results identical to a full rerun.",
      "es": "Cuando cambia un parámetro, FlowCV recalcula solo los pasos dependientes, bloquea resultados obsoletos y entrega un resultado idéntico al de correr todo desde cero."
    },
    "en": [
      "Keeping every module linked also guarantees consistency whenever an analytical parameter changes.\n\nHere we demonstrate FlowCV's dependency engine on a compact six-thousand-lymphocyte workflow.",
      "Suppose we open Clustering Studio and change a single parameter in FlowSOM, increasing the number of metaclusters from six to eight.",
      "When we run that module, FlowCV inspects the dependency graph: because UMAP does not depend on FlowSOM, UMAP is kept untouched, only FlowSOM recomputes, and downstream Review, Figure, and Export nodes wait until the updated clusters finish.",
      "FlowSOM completes in five seconds. More importantly, when we tested an upstream scaling cofactor change from one hundred fifty to five, one-third of cells changed clusters, FlowCV refused to reuse outdated results, and partial recomputation produced the exact same labels and exported CSV as recomputing the entire workflow.\n\nWith the analytical pipeline verified from unmixing to dependency tracking, let's explore the ccRCC T-cell biology."
    ],
    "es": [
      "Conectar cada módulo también garantiza consistencia cada vez que ajustamos un parámetro.\n\nAquí mostramos el motor de dependencias de FlowCV en un flujo compacto de seis mil linfocitos.",
      "Supongamos que abrimos Clustering Studio y cambiamos un solo parámetro en FlowSOM, aumentando los metaclústeres de seis a ocho.",
      "Al ejecutar el módulo, FlowCV revisa el grafo de dependencias: deja UMAP intacto, ejecuta únicamente FlowSOM y deja en espera la revisión, la figura y las exportaciones hasta tener los nuevos clústeres.",
      "FlowSOM termina en cinco segundos. Más importante que la velocidad es la integridad: al probar un cambio de cofactor de escalado de ciento cincuenta a cinco, un tercio de las células cambió de grupo, FlowCV bloqueó la reutilización de salidas obsoletas y el recálculo parcial dio exactamente las mismas etiquetas y CSV que correr todo de nuevo.\n\nCon el flujo técnico validado, sumerjámonos sin interrupciones en los resultados biológicos del estudio renal."
    ]
  },
  "s-rccsteps": {
    "summary": {
      "en": "Jointly clustering all 138,000 ccRCC T cells across 17 markers resolves the main blood-to-tumor shift: expansion of resident exhausted CD8 T cells and drop in circulating CD8 TEMRA.",
      "es": "Al agrupar juntas las 138 mil células T renales con los 17 marcadores, el mayor cambio de sangre a tumor es la expansión de CD8 residentes agotadas y la caída de CD8 TEMRA circulantes."
    },
    "en": [
      "Turning to our full ccRCC cohort of 138,024 T cells across all seventeen markers, FlowCV links four complementary analytical views.\n\nFirst, we inspect the transformed marker distributions and positivity thresholds across blood and tumor—for example, CD69 rises sharply from five percent in blood to sixty-two percent in tumor.",
      "Next, UMAP summarizes the global phenotypic structure while FlowSOM clusters cells jointly across all seventeen markers.",
      "Biological annotation is grounded directly in the median marker expression heatmap.\n\nWithin CD8 T cells, we resolve naive and central-memory cells, CD8 TEMRA, effector-memory, tissue-resident, and resident exhausted populations; within CD4 T cells, we resolve naive, cytotoxic, memory, resident, and regulatory T cells.",
      "Placing paired blood and tumor medians beside each cluster makes the compartment shift unmistakable: resident exhausted CD8 T cells expand from under one percent in blood to nearly a third of tumor T cells, while circulating CD8 TEMRA drop from thirty-two to five percent.\n\nNext, let's focus on the CD8 compartment and build a linked publication figure directly from these saved results."
    ],
    "es": [
      "Volviendo a nuestra cohorte renal completa de 138.024 células T y diecisiete marcadores, FlowCV conecta cuatro vistas complementarias.\n\nPrimero inspeccionamos las distribuciones transformadas y umbrales por tejido: CD69 sube de cinco por ciento en sangre a sesenta y dos por ciento en tumor.",
      "Segundo, UMAP resume la estructura fenotípica global mientras FlowSOM agrupa las células usando los diecisiete marcadores simultáneamente.",
      "La anotación biológica se sustenta directamente en este heatmap de expresión mediana por marcador.\n\nEn CD8 distinguimos vírgenes y memoria central, CD8 TEMRA, memoria efectora, residentes y residentes agotadas; en CD4 distinguimos vírgenes, citotóxicas, memoria, residentes y Treg.",
      "Al mostrar las medianas pareadas de sangre y tumor junto a cada clúster, el cambio es evidente: las CD8 residentes agotadas pasan de menos de uno por ciento en sangre a casi un tercio de las T tumorales, mientras las CD8 TEMRA circulantes bajan de treinta y dos a cinco por ciento.\n\nAhora enfoquémonos en CD8 para armar una figura multipanel directamente desde estos resultados."
    ]
  },
  "s-figure": {
    "summary": {
      "en": "Multi-panel CD8 figures are composed directly from saved FlowCV outputs; visual edits via the Figure assistant never alter underlying data.",
      "es": "Las figuras multipanel de CD8 se arman directamente desde resultados guardados; las ediciones visuales con el asistente nunca alteran los datos."
    },
    "en": [
      "Inside Figure Studio, we focus specifically on the CD8 T-cell compartment and assemble a multi-panel publication figure directly from our saved FlowCV outputs—no exporting count tables to external plotting software.",
      "Panel A shows the CD8 UMAP projections separated by patient alongside each sample's phenotypic composition.",
      "Panel B shows the shared CD8 phenotypic map with consistent coordinates and colors.",
      "Panel C summarizes the median marker profiles across every annotated CD8 population.",
      "Panel D compares paired blood and tumor CD8 composition as stacked percentages.",
      "Visual formatting can be adjusted plot by plot or across an entire page. With the Figure assistant, users describe styling edits—such as hiding axis ticks, switching to Magma, relabeling colorbars, or formatting twenty-one scatterplots at once—in natural language, reviewing every proposed change before applying it.",
      "Crucially, styling never alters a single cell, median, or count—the figure stays traceable to its saved analysis and exports directly to PNG, SVG, or PDF.\n\nNow let's examine the CD8 differentiation trajectory in three dimensions."
    ],
    "es": [
      "En Figure Studio nos enfocamos en las células T CD8 y armamos una figura multipanel de publicación directamente desde los resultados guardados, sin exportar tablas a otro programa.",
      "El panel A muestra los UMAP de CD8 por paciente junto con la composición de cada muestra.",
      "El panel B presenta el mapa fenotípico compartido de CD8 con coordenadas y colores consistentes.",
      "El panel C resume la expresión mediana de marcadores en cada población CD8 anotada.",
      "El panel D compara en barras apiladas la composición CD8 pareada entre sangre y tumor.",
      "El formato visual se puede ajustar gráfico por gráfico o en bloque. Con el Figure assistant, el usuario describe cambios estéticos en lenguaje natural —ocultar ejes, cambiar a Magma, rotular extremos o formatear veintiún gráficos de una sola vez— revisando cada cambio antes de aplicarlo.",
      "Lo esencial es que editar la apariencia nunca toca los datos subyacentes: la figura sigue vinculada a su análisis y se exporta directamente en PNG, SVG o PDF.\n\nExploremos ahora la trayectoria de agotamiento CD8 en tres dimensiones."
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
      "We close the ccRCC reanalysis with this interactive 3D explorer covering all 68,936 clustered CD8 T cells.\n\nRather than looking at static plots in isolation, we can switch seamlessly across annotated cell types—including TEMRA and resident exhausted subsets—tissue origin comparing blood and tumor, inferred pseudotime with Slingshot trajectories overlaid, or any individual marker directly on the same cells.\n\nBefore showing how your lab can access FlowCV today, let me highlight six capabilities built into FlowCV that you will not find in any other commercial or open-source cytometry software."
    ],
    "es": [
      "Cerramos el estudio renal con este explorador 3D interactivo sobre las 68.936 células T CD8 agrupadas.\n\nEn lugar de vistas estáticas aisladas, podemos alternar en vivo entre fenotipo anotado —incluyendo TEMRA y residentes agotadas—, tejido de origen comparando sangre y tumor, pseudotiempo inferido con las trayectorias de Slingshot superpuestas, o cualquier marcador individual sobre las mismas células.\n\nAntes de mostrar cómo acceder hoy a FlowCV, quiero resumir seis capacidades ya operativas en FlowCV que no existen en ningún otro software de citometría, ni comercial ni gratuito."
    ]
  },
  "s-unique": {
    "summary": {
      "en": "Six production capabilities unique to FlowCV—native MCP server for AI agents, diff-reviewed NL/voice figure assistant, live synced dual-screen web studios, interactive 3D HTML + orbit MP4 + Prism .pzfx export, cryptographic stale-output blocking + portable .fcv bundles, and parallel 4×8×6 multi-method benchmarking with FlowJo .wsp & Gating-by-Example.",
      "es": "Seis capacidades exclusivas de FlowCV ya en producción: servidor MCP nativo para agentes IA, asistente de figuras por texto/voz con revisión previa sin tocar datos, estudios web sincronizados en doble pantalla, exportación 3D HTML interactivo + video MP4 + Prism .pzfx, bloqueo criptográfico de salidas obsoletas + paquetes portables .fcv, y comparación en paralelo (4 unmixing × 8 batch × 6 trayectorias 3D) con importación .wsp y Gating-by-Example."
    },
    "en": [
      "Beyond reproducing commercial benchmarks on real ccRCC data, FlowCV introduces six production capabilities not found in FlowJo, OMIQ, Cytobank, FCS Express, SpectroFlo, or existing free tools.\n\nFirst, AI and modern ergonomics: FlowCV is the first cytometry platform with a native Model Context Protocol—MCP—server exposing sixteen OAuth-scoped tools so ChatGPT, Claude, or lab agents can inspect datasets, QC reports, and draft workflows while enforcing human review. Second, our natural-language and voice Figure Assistant batch-styles twenty or more linked plots at once through a Current-to-Proposed diff table without ever mutating underlying cells or statistics. Third, browser-native live dual-screen studios automatically detect an external monitor so you can keep the workflow graph on Screen 1 while gating, unmixing, or inspecting FlowSOM trees live on Screen 2.",
      "Second, publication export, reproducibility, and open breadth: directly from Figure Studio, FlowCV exports self-contained interactive 3D HTML compositions that any reviewer can rotate with zero software install, alongside 3D orbit MP4 videos, editable PowerPoint slides, and native GraphPad Prism .pzfx files.\n\nUnder the hood, cryptographic DAG lineage blocks reuse of stale outputs whenever a cofactor, gate, or matrix changes, recomputes only affected branches, and packs data, workflow, and saved results into one portable .fcv bundle.\n\nFinally, users can benchmark four spectral unmixing routes, eight batch-correction methods, and six 3D trajectory engines—Slingshot, PAGA, VIA, CytoTree, Wishbone, and Wanderlust—in parallel branches without duplicating FCS files, while importing FlowJo .wsp workspaces natively and propagating manual gates with Gating-by-Example.",
      "None of the existing commercial or open cytometry suites brings these capabilities together—yet all six are already live in FlowCV today, completely free for academia and self-hostable via Docker.\n\nHere is how your laboratory can open FlowCV right now."
    ],
    "es": [
      "Más allá de igualar los referentes comerciales en datos reales de ccRCC, FlowCV incorpora seis capacidades ya en producción que no existen en FlowJo, OMIQ, Cytobank, FCS Express, SpectroFlo ni herramientas gratuitas.\n\nPrimero, IA y ergonomía moderna: FlowCV es la primera plataforma de citometría con servidor MCP nativo —dieciséis herramientas vía OAuth2— para conectar ChatGPT, Claude o agentes de laboratorio a datasets, QC y borradores de flujos, manteniendo siempre la revisión humana. Segundo, el Figure Assistant por texto y voz formatea en bloque más de veinte gráficos vinculados mediante una tabla de cambios revisable sin tocar nunca células ni estadísticas. Tercero, los estudios web en doble pantalla sincronizada detectan un monitor externo para dejar el flujo en la Pantalla 1 mientras haces gating, unmixing o revisas árboles SOM en vivo en la Pantalla 2.",
      "En exportación, reproducibilidad y amplitud abierta: desde Figure Studio exportamos composiciones 3D en HTML interactivo autocontenido —que cualquier revisor puede rotar en su navegador sin instalar nada—, videos orbitales 3D en MP4, diapositivas editables .pptx y tablas nativas de GraphPad Prism .pzfx.\n\nBajo el capó, el linaje criptográfico bloquea salidas obsoletas ante cualquier cambio de cofactor, gate o matriz, recalcula solo las ramas afectadas y empaqueta datos, flujo y resultados en un solo archivo portable .fcv.\n\nAdemás, permite comparar cuatro métodos de unmixing, ocho de corrección de batch y seis motores de trayectorias 3D —Slingshot, PAGA, VIA, CytoTree, Wishbone y Wanderlust— en ramas paralelas sin duplicar FCS, importando archivos .wsp de FlowJo y propagando gates con Gating-by-Example.",
      "Ninguna suite comercial ni abierta reúne estas capacidades; las seis ya están funcionando hoy en FlowCV, gratis para la academia y desplegables localmente con Docker.\n\nAsí puede acceder hoy mismo su laboratorio."
    ]
  },
  "s-access": {
    "summary": {
      "en": "FlowCV is free on the web with an institutional academic email, self-hostable via Docker, and coming soon as an offline Windows 11 installer.",
      "es": "FlowCV es gratuito en la web con correo académico, autohospedable con Docker y próximamente disponible como instalador offline para Windows 11."
    },
    "en": [
      "FlowCV adapts to different laboratory infrastructures.\n\nFirst, the web platform hosted by Fundación Ciencia & Vida is open and free for academia: scan this QR code or visit apps.cienciavida.org/flowcv, sign in with your institutional email, and start analyzing FCS files immediately—with over one hundred thirty Chilean institutions and three thousand institutions worldwide already enabled.",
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
      "en": "FlowCV connects data, analytical decisions, and biological interpretation in one open, traceable, and accessible workflow.",
      "es": "FlowCV conecta datos, decisiones analíticas e interpretación biológica en un solo flujo abierto, trazable y accesible."
    },
    "en": [
      "To summarize, FlowCV addresses the analytical bottleneck of high-dimensional flow cytometry through four contributions: integrated methods from spectral unmixing and batch correction to clustering and figures; recorded parameters with dependency tracking that blocks stale outputs; shared analytical context across datasets and exports; and free institutional access for research and teaching without requiring coding.",
      "Our immediate priorities are expanding validation across additional datasets and laboratories with cell-by-cell OMIQ comparisons, integrating tumor CD8 states with clinical outcomes, validating automated gating on our own panels, and releasing both the public code repository and the Windows desktop installer.\n\nFinally, I would like to acknowledge the people and institutions behind this work."
    ],
    "es": [
      "En resumen, FlowCV responde al cuello de botella analítico de la citometría de alta dimensión mediante cuatro aportes: métodos integrados desde unmixing y corrección de batch hasta clustering y figuras; registro de parámetros con control de dependencias que bloquea salidas obsoletas; contexto analítico compartido en workspaces y exportaciones; y acceso académico gratuito para investigación y docencia sin necesidad de programar.",
      "Nuestras prioridades inmediatas son ampliar la validación en más laboratorios con comparaciones célula a célula frente a OMIQ, vincular los estados CD8 tumorales con desenlaces clínicos, validar gating automático en nuestros paneles, y liberar el repositorio público junto con el instalador para Windows.\n\nFinalmente, quiero agradecer al equipo e instituciones que hicieron posible este trabajo."
    ]
  },
  "s-ack": {
    "summary": {
      "en": "Acknowledgements: patients, team, institutions, and funding.",
      "es": "Agradecimientos: pacientes, equipo, instituciones y financiamiento."
    },
    "en": [
      "First, I want to thank the patients of Hospital Barros Luco Trudeau who generously donated their blood and tumor samples to science.\n\nI thank our team at the Immunoncology Laboratory at Centro Ciencia & Vida and Universidad San Sebastián—especially Catalina Bustamante for the ccRCC study and Alvaro Lladser for leading the group—as well as our collaborators at Universidad de Chile for access to the Cytek Aurora, and ANID Basal, FONDECYT, and FONDEQUIP for funding.\n\nThank you very much for your attention, and I am happy to take questions."
    ],
    "es": [
      "Primero, agradezco profundamente a las y los pacientes del Hospital Barros Luco Trudeau que donaron sus muestras de sangre y tumor a la ciencia.\n\nAgradezco a nuestro equipo del Laboratorio de Inmunooncología del Centro Ciencia & Vida y la Universidad San Sebastián —especialmente a Catalina Bustamante por el estudio renal y a Álvaro Lladser por liderar el grupo—, al Laboratorio de Inmunología de la Universidad de Chile por el acceso al Cytek Aurora, y a ANID Basal, FONDECYT y FONDEQUIP por el financiamiento.\n\nMuchas gracias. Con gusto respondo sus preguntas."
    ]
  }
};
