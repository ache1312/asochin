// Generated from final EN/ES scripts + bilingual per-slide key messages
window.DECK_NOTES = {
  "s-title": {
    "summary": {
      "es": "FlowCV hace el análisis de citometría multiparamétrica de principio a fin y guarda cada paso en un solo lugar.",
      "en": "FlowCV runs multiparameter flow cytometry analysis end to end and keeps every step in one place."
    },
    "en": [
      "Thank you. Today I'm going to show you FlowCV, a platform we've been developing to run multiparameter cytometry analyses from start to finish—and keep every step of the process in one place."
    ],
    "es": [
      "Soy Sergio Hernández. Hoy presentaré FlowCV, una plataforma abierta para el análisis integrado de citometría de flujo de alta dimensión. Les mostraré cómo conectamos los datos, las decisiones analíticas y la interpretación biológica en un solo flujo de trabajo."
    ]
  },
  "s-what": {
    "summary": {
      "es": "Analizar marcadores de a pares crece combinatoriamente (7 marcadores dan 21 gráficos), y la citometría convencional llega a su límite cerca de 20–30 marcadores.",
      "en": "Pairwise marker inspection scales combinatorially (7 markers yield 21 plots), and conventional cytometry hits a ceiling around 20–30 markers."
    },
    "en": [
      "In a classic two-marker setup—say, CD4 and CD8—each cell maps to a single point in a two-dimensional plot.",
      "Thousands of events resolve into discrete populations,",
      "and a single manual gate isolates our CD4 T cells.",
      "Scale that up to just seven markers, and we already face twenty-one pairwise plots.",
      "Conventional systems assign one detector per fluorophore and hit a practical ceiling around twenty to thirty markers. Capturing the full emission spectrum opens the door to larger panels—and a much higher-dimensional space to explore."
    ],
    "es": [
      "Partamos con un ejemplo familiar de citometría de flujo convencional. Cada punto representa las mediciones de fluorescencia de una célula. Aquí estamos mirando CD4 y CD8.",
      "Cuando acumulamos miles de eventos, se hacen visibles distintas poblaciones celulares.",
      "Un gate 2D estándar selecciona una población, como las células T CD4 positivas que vemos aquí.",
      "Sin embargo, con apenas siete marcadores ya tenemos veintiún gráficos 2D posibles de exactamente las mismas células.",
      "En citometría convencional, el solapamiento espectral y la inspección en 2D limitan el tamaño de nuestros paneles. La citometría espectral supera este límite óptico."
    ]
  },
  "s-spec": {
    "summary": {
      "es": "El unmixing espectral permite paneles más grandes y mueve el cuello de botella de la adquisición al análisis, con tres desafíos: complejidad fenotípica, reutilización e integración.",
      "en": "Spectral unmixing enables larger panels and shifts the bottleneck from acquisition to analysis, creating three challenges: phenotypic complexity, reuse, and integration."
    },
    "en": [
      "Here is a real T cell from our clear cell renal carcinoma study, measured simultaneously across sixty-four detectors.",
      "Single-stain controls provide eighteen reference spectra for this panel: seventeen markers plus the viability dye.",
      "Spectral unmixing estimates the contribution of each fluorophore. Biological interpretation comes afterward. Coexpression of CD8, PD-1, TIM-3 and CD39 supports the exhaustion phenotype defined in the study, while unmixing only provides fluorescence intensities.",
      "With accurate reference controls, including autofluorescence, we can measure many more markers in a single tube. The main limitation is no longer acquisition; it is data analysis.",
      "This creates three main challenges: phenotypic complexity, data reuse, and method integration. Let's look at the first challenge using our renal carcinoma T cells."
    ],
    "es": [
      "Aquí hay una célula T real de nuestro estudio de carcinoma renal de células claras, medida simultáneamente en sesenta y cuatro detectores.",
      "Los controles de tinción individual entregan dieciocho espectros de referencia para este panel: diecisiete marcadores más el colorante de viabilidad.",
      "El unmixing espectral estima la contribución de cada fluoróforo. La interpretación biológica viene después. La coexpresión de CD8, PD-1, TIM-3 y CD39 sustenta el fenotipo de agotamiento definido en el estudio, mientras que el unmixing solo entrega intensidades de fluorescencia.",
      "Con controles de referencia precisos, incluyendo autofluorescencia, podemos medir muchos más marcadores en un solo tubo. La principal limitación ya no está en la adquisición; está en el análisis de datos.",
      "Esto genera tres desafíos principales: complejidad fenotípica, reutilización de datos e integración de métodos. Veamos el primer desafío usando las células T de nuestro estudio de carcinoma renal."
    ]
  },
  "s-dims": {
    "summary": {
      "es": "Las compuertas de memoria clásicas meten estados funcionales distintos bajo una misma etiqueta: el 97 % de las CD8 agotadas cae en EM. Por eso se necesitan criterios explícitos y análisis multidimensional.",
      "en": "Classic memory gates group distinct functional states under one label: 97% of exhausted CD8 T cells fall into EM, so explicit criteria and multidimensional analysis are needed."
    },
    "en": [
      "Here we have six thousand T cells from our renal study and seven of its seventeen markers. Together, they generate twenty-one possible 2D plots.",
      "A standard memory strategy uses only two of them: CD4 versus CD8 to select CD8 T cells, and CCR7 versus CD45RO to define naive and memory subsets.",
      "Among these CD8 T cells, six hundred and eighteen meet the exhaustion definition of the study: PD-1, TIM-3 and CD39 positive. Five hundred and ninety-nine, or ninety-seven percent, fall inside the effector-memory quadrant. Of course, if you look for exhaustion, you open additional markers. The point is that standard memory gates group different functional states under one label, so key phenotypes stay hidden unless you know which plots to check.",
      "With fifty markers, spectral panels generate one thousand two hundred and twenty-five possible 2D plots.",
      "So we need explicit gating criteria complemented by multidimensional analysis. That is the first challenge. The second challenge appears when we try to reuse data later."
    ],
    "es": [
      "Aquí tenemos seis mil células T de nuestro estudio renal y siete de sus diecisiete marcadores. Juntos generan veintiún gráficos 2D posibles.",
      "Una estrategia estándar de memoria utiliza solo dos de ellos: CD4 frente a CD8 para seleccionar las células T CD8, y CCR7 frente a CD45RO para definir subpoblaciones vírgenes y de memoria.",
      "Entre estas células T CD8, seiscientas dieciocho cumplen la definición de agotamiento del estudio: PD-1, TIM-3 y CD39 positivas. Quinientas noventa y nueve, o el noventa y siete por ciento, caen dentro del cuadrante de memoria efectora. Por supuesto, si buscas agotamiento, abres marcadores adicionales. El punto es que los gates estándar de memoria agrupan distintos estados funcionales bajo una misma etiqueta, de modo que fenotipos clave quedan ocultos a menos que sepas qué gráficos revisar.",
      "Con cincuenta marcadores, los paneles espectrales generan mil doscientos veinticinco gráficos 2D posibles.",
      "Así que necesitamos criterios explícitos de gating complementados con análisis multidimensional. Ese es el primer desafío. El segundo desafío aparece cuando intentamos reutilizar datos más adelante."
    ]
  },
  "s-gold": {
    "summary": {
      "es": "El FCS guarda las mediciones pero no las decisiones analíticas, así que para reutilizar datos hay que preservar ese contexto junto a los archivos.",
      "en": "FCS files store measurements but not analytical decisions, so reusing data requires preserving that context alongside the files."
    },
    "en": [
      "Saving FCS files preserves the raw measurements, but looking at these six thousand cells alone does not show how populations were defined.",
      "Reproducing even a basic CD4 and CD8 separation requires the scaling transformation, cofactors, gate limits and annotations. An FCS file does not save all of those decisions, while an active lab easily accumulates tens of thousands of files over ten years.",
      "Public storage also has limits. In October, FlowRepository temporarily suspended new experiment uploads due to storage capacity.",
      "Projects like 10,000 Immunomes show the value of reanalyzing published data, but reuse requires preserving the analytical context together with the files. Next is the third challenge: fragmented tools."
    ],
    "es": [
      "Guardar archivos FCS conserva las mediciones crudas, pero mirar estas seis mil células solas no muestra cómo se definieron las poblaciones.",
      "Reproducir incluso una separación básica de CD4 y CD8 requiere la transformación de escala, los cofactores, los límites de los gates y las anotaciones. Un archivo FCS no guarda esas decisiones, y aunque formatos como `.wsp` o Gating-ML almacenan gates, suelen quedar atados a software propietario o desconectados del clustering y las figuras, mientras un laboratorio activo acumula fácilmente decenas de miles de archivos en diez años.",
      "El almacenamiento público también tiene límites. En octubre, FlowRepository suspendió temporalmente la carga de nuevos experimentos por capacidad de almacenamiento.",
      "Proyectos como 10,000 Immunomes muestran el valor de reanalizar datos publicados, pero reutilizar exige conservar el contexto analítico junto con los archivos. Ahora viene el tercer desafío: las herramientas fragmentadas."
    ]
  },
  "s-gap": {
    "summary": {
      "es": "Repartir el análisis entre varios programas corta el vínculo entre la figura final y las decisiones que la produjeron.",
      "en": "Splitting analysis across separate tools breaks the direct link between the final figure and the analytical decisions behind it."
    },
    "en": [
      "In our original renal carcinoma study, the commercial workflow used three separate programs: SpectroFlo for unmixing, FlowJo for gating, and OMIQ for UMAP and FlowSOM. Every transfer between programs requires keeping files, metadata and population labels consistent.",
      "Open-source tools like Honeychrome, flowCore, CATALYST and FlowSOM are transparent and free. However, combining them requires programming skills and constant maintenance to keep the pipeline working.",
      "In both cases, count tables are usually exported to GraphPad Prism, Excel, ggplot2 or matplotlib for statistics and figures. At that step, we lose the direct link between the final figure and the original gating or clustering decisions.",
      "FlowCV integrates all of these stages in one open graphical workflow, from unmixing and gating to clustering, paired statistics and publication figures. Let me introduce the renal carcinoma cohort we used to test this approach."
    ],
    "es": [
      "En nuestro estudio original de carcinoma renal, el flujo comercial usó tres programas distintos: SpectroFlo para unmixing, FlowJo para gating y OMIQ para UMAP y FlowSOM. Cada transferencia entre programas exige mantener consistentes los archivos, metadatos y etiquetas de población.",
      "Herramientas abiertas como Honeychrome, flowCore, CATALYST y FlowSOM son transparentes y gratuitas. Sin embargo, combinarlas requiere saber programar y mantener constantemente el pipeline en funcionamiento.",
      "En ambos casos, las tablas de recuentos suelen exportarse a GraphPad Prism, Excel, ggplot2 o matplotlib para estadística y figuras. En ese paso perdemos el vínculo directo entre la figura final y las decisiones originales de gating o clustering.",
      "FlowCV reúne todas estas etapas en un solo flujo gráfico abierto y gratuito para la academia —desde el unmixing y el gating hasta el clustering y las figuras— pero su diferencia clave frente a plataformas comerciales integradas como OMIQ es que es abierto, rastrea dependencias paso a paso para bloquear resultados desactualizados y mantiene las figuras enlazadas directamente a los resultados guardados. Les presento la cohorte de carcinoma renal que usamos para probar este enfoque."
    ]
  },
  "s-rcc": {
    "summary": {
      "es": "El caso de prueba son 6 pacientes con ccRCC sin tratamiento, con sangre y tumor pareados (12 muestras, 138 mil células T, 17 marcadores), y el paciente es la unidad biológica.",
      "en": "The test case is 6 untreated ccRCC patients with paired blood and tumor (12 samples, 138k T cells, 17 markers), with the patient as the biological unit."
    },
    "en": [
      "Our cohort includes six untreated patients with clear cell renal carcinoma operated at Hospital Barros Luco Trudeau. Each contributed paired blood and tumor: twelve samples and one hundred and thirty-eight thousand T cells, with the patient as the biological unit.",
      "Seventeen markers cover lineage, memory, tissue residence, exhaustion, regulation, cytotoxicity, proliferation and migration across T-cell subsets, not coexpression in one cell.",
      "In the original study, the panel was acquired on a Cytek Aurora and analyzed with SpectroFlo, FlowJo and OMIQ, identifying twenty-three clusters. Now let's see the reanalysis in FlowCV, starting with data import."
    ],
    "es": [
      "Nuestra cohorte incluye seis pacientes sin tratamiento con carcinoma renal de células claras operados en el Hospital Barros Luco Trudeau. Cada uno aportó sangre y tumor pareados: doce muestras y ciento treinta y ocho mil células T, con el paciente como unidad biológica.",
      "Diecisiete marcadores cubren linaje, memoria, residencia tisular, agotamiento, regulación, citotoxicidad, proliferación y migración en distintos subtipos T, no coexpresión en una sola célula.",
      "En el estudio original, el panel se adquirió en un Cytek Aurora y se analizó con SpectroFlo, FlowJo y OMIQ, identificando veintitrés clústeres. Ahora veamos el reanálisis en FlowCV, partiendo por la importación de datos."
    ]
  },
  "s-flowcv": {
    "summary": {
      "es": "Los 12 FCS se cargan en un solo dataset, se verifican los nombres de marcadores y todo queda vinculado a un workspace persistente.",
      "en": "All 12 FCS files are loaded into one dataset, marker names are verified, and everything stays linked to a persistent workspace."
    },
    "en": [
      "For this demonstration, we import twelve FCS files reconstructed from the processed study data. They represent the anonymized blood and tumor pairs from P1 to P6, not the raw cytometer files.",
      "First, we upload all twelve paired files into one dataset.",
      "Next, we name the dataset and verify the channels and marker names read directly from the FCS headers. This ensures consistent marker naming across all samples before running any analysis.",
      "Finally, we connect the dataset to a saved workspace. From here on, the files, metadata and analytical steps stay linked together. Next, let's build the workflow."
    ],
    "es": [
      "Para esta demostración importamos doce archivos FCS reconstruidos desde los datos procesados del estudio. Representan los pares anonimizados de sangre y tumor de P1 a P6, no los archivos crudos del citómetro.",
      "Primero subimos los doce archivos pareados a un solo dataset.",
      "Luego nombramos el dataset y verificamos los canales y nombres de marcadores leídos directamente desde los encabezados FCS. Esto asegura nombres consistentes en todas las muestras antes de correr cualquier análisis.",
      "Finalmente conectamos el dataset a un workspace guardado. Desde aquí, los archivos, metadatos y pasos analíticos permanecen unidos. Ahora construyamos el flujo de trabajo."
    ]
  },
  "s-chain": {
    "summary": {
      "es": "El workflow es un grafo explícito: cada módulo registra su método, sus parámetros y su insumo.",
      "en": "The workflow is an explicit graph: each module records its method, parameters, and input."
    },
    "en": [
      "On the FlowCV canvas, we build an explicit workflow where every module records its method, its parameters and its input. Here we start by adding arcsinh scaling.",
      "Next, we connect batch correction, choosing among methods like MNN, CyCombine or Harmony, followed by UMAP. Of course, applying batch correction should always be justified by the experimental design, so real biological differences between blood and tumor are not reduced.",
      "FlowSOM clustering, population review and figure composition complete the workflow. Here we see the saved configuration before execution, ready to be reviewed or reused. Before looking at the multidimensional results, let's see how FlowCV handles classical hierarchical gating."
    ],
    "es": [
      "En el lienzo de FlowCV construimos un flujo explícito donde cada módulo registra su método, sus parámetros y su entrada. Aquí partimos agregando el módulo de unmixing espectral —cuando trabajamos desde archivos crudos— seguido de la escala arcsinh.",
      "Después conectamos la corrección de lote, eligiendo entre métodos como MNN, CyCombine o Harmony, seguida de UMAP. Por supuesto, aplicar corrección de lote siempre debe justificarse por el diseño experimental para no reducir diferencias biológicas reales entre sangre y tumor.",
      "FlowSOM, la revisión de poblaciones y la composición de figuras completan el flujo. Aquí vemos la configuración guardada antes de ejecutarse, lista para revisarse o reutilizarse. Antes de ver los resultados multidimensionales, revisemos cómo maneja FlowCV el gating jerárquico clásico."
    ]
  },
  "s-gate-app": {
    "summary": {
      "es": "Se mantiene el gating jerárquico clásico, con conteos exactos, denominadores explícitos y herencia automática a las 12 muestras.",
      "en": "Classic hierarchical gating is preserved with exact counts, explicit denominators, and automatic inheritance across all 12 samples."
    },
    "en": [
      "Gating Studio preserves classical hierarchical gating with exact counts and explicit denominators. We start with patient five's tumor: eleven thousand five hundred and two T cells.",
      "First, we select CD4 and CD8 on the axes.",
      "The parent gate selects five thousand seven hundred and fifty-one CD8 cells, fifty percent of the input.",
      "Inside CD8, we draw an illustrative two-marker child gate on PD-1 versus TIM-3, different from the study's three-marker definition.",
      "This child gate contains four thousand two hundred and thirty-four double-positive cells.",
      "Next, we expand the scope to the complete study.",
      "All twelve FCS files inherit the same gate hierarchy automatically.",
      "In Statistics, patient five's tumor shows both denominators: seventy-three point six percent of CD8 and thirty-six point eight percent of the input.",
      "Across all twelve files, we get twenty-two thousand four hundred and sixty-seven cells: thirty-two point eight percent of CD8 and sixteen point three percent of total input. Now let's analyze all seventeen markers together."
    ],
    "es": [
      "Gating Studio conserva el gating jerárquico clásico con conteos exactos y denominadores explícitos. Partimos con el tumor del paciente cinco: once mil quinientas dos células T.",
      "Primero seleccionamos CD4 y CD8 en los ejes.",
      "El gate padre selecciona cinco mil setecientas cincuenta y una células CD8, cincuenta por ciento de la entrada.",
      "Dentro de CD8 trazamos un gate hijo ilustrativo de dos marcadores en PD-1 frente a TIM-3, distinto de la definición de tres marcadores del estudio.",
      "Este gate hijo contiene cuatro mil doscientas treinta y cuatro células doble positivas.",
      "Luego ampliamos el alcance al estudio completo.",
      "Los doce archivos FCS heredan automáticamente la misma jerarquía de gates.",
      "En Statistics, el tumor del paciente cinco muestra ambos denominadores: setenta y tres coma seis por ciento de las CD8 y treinta y seis coma ocho por ciento de la entrada.",
      "En los doce archivos obtenemos veintidós mil cuatrocientas sesenta y siete células: treinta y dos coma ocho por ciento de las sesenta y ocho mil seiscientas tres CD8 definidas por este gate manual, y dieciséis coma tres por ciento del total de entrada. Ahora analicemos los diecisiete marcadores juntos."
    ]
  },
  "s-rccsteps": {
    "summary": {
      "es": "Con los 17 marcadores a la vez, el principal cambio de sangre a tumor es la expansión de las CD8 residentes agotadas (de menos de 1 % a cerca de un tercio de las T).",
      "en": "Using all 17 markers together, the main blood-to-tumor shift is the expansion of resident exhausted CD8 T cells (from <1% to ~one third of T cells)."
    },
    "en": [
      "When we analyze all one hundred and thirty-eight thousand T cells and twelve samples together, the workflow connects four complementary views. First, we inspect transformed marker distributions and positivity thresholds by tissue. Here, CD69 increases from five percent in blood to sixty-two percent in tumor, reflecting activation and tissue residence.",
      "Second, UMAP summarizes the global phenotypic structure while FlowSOM clusters cells using all seventeen markers simultaneously. As we know in cytometry, neither UMAP position nor cluster color alone defines a cell population.",
      "Third, biological annotation is based directly on this median expression heatmap across markers. These labels were compared with the original study profiles and are still under final biological review with the team.",
      "Fourth, we show the paired blood and tumor medians for the six patients right next to each cluster. The largest difference is the resident exhausted CD8 population, which increases from less than one percent in blood to about one third of tumor T cells. At the same time, circulating CD8 effectors decrease from thirty-two to five percent.\n\nBefore we explore CD8 differences between individual patients, let me spend two minutes showing how FlowCV builds linked publication figures and controls dependencies when a parameter changes."
    ],
    "es": [
      "Cuando analizamos juntas las ciento treinta y ocho mil células T y las doce muestras, el flujo conecta cuatro vistas complementarias. Primero, inspeccionamos las distribuciones transformadas y los umbrales de positividad por tejido. Aquí CD69 aumenta de cinco por ciento en sangre a sesenta y dos por ciento en tumor, reflejando activación y residencia tisular.",
      "Segundo, UMAP resume la estructura fenotípica global mientras FlowSOM agrupa células usando los diecisiete marcadores a la vez. Como sabemos en citometría, ni la posición en UMAP ni el color de un clúster definen por sí solos una población celular.",
      "Tercero, la anotación biológica se basa directamente en este heatmap de expresión mediana por marcador, comparando los perfiles de cada clúster con los del estudio original.",
      "Cuarto, mostramos las medianas pareadas de sangre y tumor de los seis pacientes justo al lado de cada clúster. La diferencia más grande es la población CD8 residente exhausta, que aumenta de menos de uno por ciento en sangre a cerca de un tercio de las células T en tumor. Al mismo tiempo, las CD8 efectoras circulantes disminuyen de treinta y dos a cinco por ciento.\n\nAntes de explorar las diferencias de CD8 entre pacientes individuales, les mostraré en dos minutos cómo FlowCV construye figuras de publicación enlazadas y controla dependencias cuando cambia un parámetro."
    ]
  },
  "s-figure": {
    "summary": {
      "es": "Las figuras multipanel se arman directamente desde los resultados guardados, y las ediciones visuales no tocan los datos.",
      "en": "Multi-panel figures are assembled directly from saved results, and visual edits never touch the underlying data."
    },
    "en": [
      "In Figure Studio, we build a multi-panel publication figure directly from saved CD8 results across all twelve samples. We do not need to export tables or recreate plots in another program.",
      "Panel A shows UMAP projections separated by patient, together with each sample's CD8 composition.",
      "Panel B shows the shared CD8 phenotype map with consistent colors and coordinates.",
      "Panel C summarizes median marker expression across each annotated CD8 population.",
      "Panel D compares stacked CD8 proportions between paired blood and tumor samples.",
      "This prepared demonstration of the Figure assistant shows visual edits using natural language. Every change must be reviewed before applying it. Here we hide axis values in panel B, change panel C to the Magma color scale, label the colorbar limits, and format all twenty-one CD8 plots in a single request.\n\nThese edits only change visual appearance. No cells, medians or counts are modified, and the figure exports directly as PNG, SVG or PDF. Next, let's see what happens when we change an analysis parameter."
    ],
    "es": [
      "En Figure Studio construimos una figura multipanel de publicación directamente desde los resultados guardados de CD8 de las doce muestras. No necesitamos exportar tablas ni rehacer gráficos en otro programa.",
      "El panel A muestra las proyecciones UMAP separadas por paciente, junto con la composición CD8 de cada muestra.",
      "El panel B muestra el mapa compartido de fenotipos CD8 con colores y coordenadas consistentes.",
      "El panel C resume la expresión mediana de marcadores en cada población CD8 anotada.",
      "El panel D compara en barras apiladas las proporciones CD8 entre muestras pareadas de sangre y tumor.",
      "Esta demostración preparada del asistente de figuras muestra ediciones visuales usando lenguaje natural. Cada cambio debe revisarse antes de aplicarlo. Aquí ocultamos los valores de ejes en el panel B, cambiamos el panel C a la escala Magma, rotulamos los extremos de color y damos formato a los veintiún gráficos de CD8 en una sola solicitud.\n\nEstas ediciones solo cambian la apariencia visual. No se modifica ninguna célula, mediana ni recuento, y la figura se exporta directamente en PNG, SVG o PDF. Ahora veamos qué ocurre cuando cambiamos un parámetro del análisis."
    ]
  },
  "s-deps": {
    "summary": {
      "es": "Si cambia un parámetro, solo se recalculan los pasos dependientes, se bloquean los resultados obsoletos y el resultado es idéntico al de correr todo de nuevo.",
      "en": "When a parameter changes, only dependent steps recompute, outdated results are blocked, and the output matches a full rerun."
    },
    "en": [
      "To demonstrate dependency tracking on a separate public example, here is a workflow of six thousand lymphocytes. Suppose we want to test eight FlowSOM metaclusters instead of six.",
      "We change that single parameter inside Clustering Studio.",
      "When we run the module, the engine checks the dependency graph. It keeps UMAP untouched, runs only FlowSOM, and marks population review, figures and exports as dependent steps waiting for the new clusters.",
      "FlowSOM finished in five seconds. More important than speed is scientific integrity. In a separate engine test on these same six thousand cells, changing the arcsinh cofactor from one hundred and fifty to five moved one third of the cells to a different cluster. FlowCV blocked the reuse of outdated results. Recomputing only the dependent steps produced the exact same cluster labels and the exact same CSV file as running the entire workflow again. With traceability confirmed, let's return to the biology of the renal carcinoma study."
    ],
    "es": [
      "Para mostrar el control de dependencias en un ejemplo público separado, aquí tenemos un flujo de seis mil linfocitos. Supongamos que queremos probar ocho metaclústeres de FlowSOM en lugar de seis.",
      "Cambiamos ese único parámetro dentro de Clustering Studio.",
      "Cuando ejecutamos el módulo, el motor revisa el grafo de dependencias. Deja UMAP intacto, ejecuta solo FlowSOM y marca la revisión de poblaciones, figuras y exportaciones como pasos dependientes a la espera de los nuevos clústeres.",
      "FlowSOM terminó en cinco segundos. Más importante que la velocidad es la integridad científica. En una prueba separada del motor con estas mismas seis mil células, cambiar el cofactor arcsinh de ciento cincuenta a cinco movió un tercio de las células a otro clúster. FlowCV bloqueó la reutilización de resultados desactualizados. Recalcular solo los pasos dependientes produjo exactamente las mismas etiquetas de clúster y exactamente el mismo archivo CSV que volver a correr todo el flujo. Con la trazabilidad confirmada, volvamos a la biología del estudio de carcinoma renal."
    ]
  },
  "s-rccres": {
    "summary": {
      "es": "La razón agotadas/progenitoras entre las CD8 PD-1⁺ del tumor varía unas 7 veces entre pacientes (de ≈3:1 a 21:1).",
      "en": "The exhausted-to-progenitor ratio among tumor PD-1⁺ CD8 T cells varies ~7-fold across patients (from ~3:1 to 21:1)."
    },
    "en": [
      "First, as a biological control, the direction of blood-versus-tumor changes agrees with the original study in all six patients. This confirms directional concordance, not full method equivalence. Beyond these expected tissue differences, our main question is how CD8 T-cell states vary from one renal tumor to another.\n\nUsing Slingshot inside FlowCV, we infer a phenotypic trajectory across CD8 T cells. It orders profiles from high CCR7 and TCF-1 toward PD-1 and CD69, then TIM-3 and CD39, and finally Ki-67.",
      "Along this inferred trajectory, the exhausted segment contains fifty-nine percent of the assigned tumor CD8 T cells, compared with about one percent in blood.",
      "Now let's look at each tumor individually, using all intratumoral PD-1-positive CD8 T cells independently of the trajectory. The ratio of TIM-3⁺ CD39⁺ exhausted cells to TCF-1⁺ progenitor-like cells varies almost eight times across these six untreated patients, from about three to one in P6 up to twenty-one to one in P5. In renal carcinoma, this balance between progenitor and exhausted CD8 cells is an important source of intratumoral heterogeneity.",
      "Here is the trajectory projected onto the CD8 UMAP. Two important limitations apply. First, pseudotime orders phenotypic similarity from a single time point; it does not demonstrate cell differentiation or migration. Second, with six patients and annotations still under review, this result is exploratory and does not establish a clinical association. However, CD8 T cells do not follow only one trajectory."
    ],
    "es": [
      "Primero, como control biológico, la dirección de los cambios entre sangre y tumor concuerda con el estudio original en los seis pacientes. Esto confirma coherencia direccional, no equivalencia completa de métodos. Más allá de estas diferencias esperables entre tejidos, nuestra pregunta principal es cómo varían los estados T CD8 de un tumor renal a otro.\n\nUsando Slingshot dentro de FlowCV inferimos una trayectoria fenotípica en las células T CD8. Ordena perfiles desde alta expresión de CCR7 y TCF-1 hacia PD-1 y CD69, luego TIM-3 y CD39, y finalmente Ki-67.",
      "A lo largo de esta trayectoria inferida, el tercio final exhausto contiene el cuarenta y uno por ciento de las CD8 tumorales asignadas a esta rama, frente a cerca del uno por ciento en sangre.",
      "Ahora miremos cada tumor individualmente, usando todas las CD8 PD-1 positivas intratumorales de forma independiente de la trayectoria. La razón entre células exhaustas TIM-3⁺ CD39⁺ y células tipo progenitoras TCF-1⁺ varía más de siete veces entre estos seis pacientes sin tratamiento, desde alrededor de tres a uno en P6 hasta veintiuno a uno en P5. En carcinoma renal, este balance entre CD8 progenitoras y exhaustas es una fuente importante de heterogeneidad intratumoral.",
      "Aquí está la trayectoria proyectada sobre el UMAP de CD8. Aplican dos limitaciones importantes. Primero, el pseudotiempo ordena similitud fenotípica a partir de un único punto temporal; no demuestra diferenciación celular ni migración. Segundo, con seis pacientes, este resultado es exploratorio y no establece una asociación clínica. Sin embargo, las células T CD8 no siguen una sola trayectoria."
    ]
  },
  "s-traj-all": {
    "summary": {
      "es": "Partiendo de CD8 naïve se infieren cuatro trayectorias, y dos de ellas (agotada residente y TRM CD103⁺) están enriquecidas en el tumor.",
      "en": "Starting from naive CD8 T cells, four trajectories are inferred, and two (resident exhausted and CD103⁺ TRM) are enriched in the tumor."
    },
    "en": [
      "When we place the root of Slingshot in naive CD8 T cells, the analysis infers four distinct phenotypic trajectories across blood and tumor.\n\nThe density plots on the right show clear tissue enrichment in the last part of each branch. The effector trajectory predominates in peripheral blood, with sixty percent in blood versus thirty-four percent in tumor, reflecting circulating cytotoxic cells. In contrast, two trajectories are strongly enriched inside the tumor: the resident exhausted branch, with forty-one percent in tumor versus one percent in blood, and the CD103-positive tissue-resident memory branch, reaching seventy-nine percent in tumor versus seven percent in blood. We also observe a smaller central-memory branch.\n\nAgain, these branches are reproducible hypotheses of phenotypic organization generated from the same explicit workflow. They are not cell fates proven by temporal lineage tracking. Now let's bring all of these populations and trajectories together into one interactive map."
    ],
    "es": [
      "Cuando colocamos la raíz de Slingshot en las células T CD8 vírgenes, el análisis infiere cuatro trayectorias fenotípicas distintas entre sangre y tumor.\n\nDentro de las células asignadas a cada rama, los gráficos de densidad de la derecha muestran un enriquecimiento tisular claro en el tercio final. La trayectoria efectora predomina en sangre periférica, con sesenta por ciento en sangre frente a treinta y cuatro por ciento en tumor, reflejando células citotóxicas circulantes. En contraste, dos trayectorias están fuertemente enriquecidas dentro del tumor: la rama residente exhausta, con cuarenta y uno por ciento en tumor frente a uno por ciento en sangre, y la rama de memoria residente CD103 positiva, que alcanza setenta y nueve por ciento en tumor frente a siete por ciento en sangre. También observamos una rama menor de memoria central.\n\nDe nuevo, estas ramas son hipótesis reproducibles de organización fenotípica generadas desde el mismo flujo explícito. No son destinos celulares probados por rastreo temporal de linaje. Ahora reunamos todas estas poblaciones y trayectorias en un solo mapa interactivo."
    ]
  },
  "s-ctend": {
    "summary": {
      "es": "Un explorador 3D en el navegador muestra fenotipo, tejido, pseudotiempo y marcadores sobre las mismas CD8 anotadas.",
      "en": "An in-browser 3D explorer displays phenotype, tissue, pseudotime, and markers on the exact same annotated CD8 T cells."
    },
    "en": [
      "We close the renal study by returning to the opening 3D map, now showing all sixty-eight thousand nine hundred and thirty-six CD8 T cells annotated from their marker profiles.\n\nIn this interactive explorer, we are not limited to a single static view. We can inspect the exact same cells colored by annotated phenotype, tissue of origin, inferred pseudotime or any individual marker, and overlay the Slingshot trajectories directly on top. As mentioned, these annotations remain under final biological review.\n\nEverything you just saw, from FCS import and hierarchical gating to clustering, linked figures and this 3D explorer, runs directly in the browser. Here is how you can access FlowCV today."
    ],
    "es": [
      "Cerramos el estudio renal volviendo al mapa 3D de la portada, ahora mostrando las sesenta y ocho mil novecientas treinta y seis células T CD8 definidas en el análisis multidimensional y anotadas a partir de sus perfiles de marcadores.\n\nEn este explorador interactivo no estamos limitados a una sola vista estática. Podemos inspeccionar exactamente las mismas células coloreadas por fenotipo anotado, tejido de origen, pseudotiempo inferido o cualquier marcador individual, y superponer las trayectorias de Slingshot encima.\n\nTodo lo que acaban de ver, desde la importación de FCS y el gating jerárquico hasta el clustering, las figuras enlazadas y este explorador 3D, corre directamente en el navegador. Así pueden acceder hoy a FlowCV."
    ]
  },
  "s-access": {
    "summary": {
      "es": "Se puede acceder por web gratis con correo académico o instalar localmente con Docker; el instalador para Windows está en desarrollo.",
      "en": "FlowCV is free on the web with an academic email or self-hostable via Docker; a Windows desktop installer is in development."
    },
    "en": [
      "This link and QR code open the web platform. A verified academic email gives you a free Analyst account for research and teaching. As of November ninth, one hundred and thirty-seven Chilean institutions are enabled within more than three thousand across twenty-one countries.",
      "Core facilities and labs needing local control over data can install FlowCV on their own server using Docker.",
      "For offline desktop work, a Windows 11 installer including Python, R and the database is in development. To summarize, here are four main points and our next priorities."
    ],
    "es": [
      "Este enlace y código QR abren la plataforma web. Un correo académico verificado otorga una cuenta gratuita de analista para investigación y docencia. Al nueve de noviembre hay ciento treinta y siete dominios institucionales chilenos habilitados en el catálogo, dentro de más de tres mil en veintiún países.",
      "Las unidades de citometría y laboratorios que necesiten control local sobre sus datos pueden instalar FlowCV en su propio servidor usando Docker.",
      "Para trabajo de escritorio sin conexión, está en desarrollo un instalador para Windows once que incluye Python, R y la base de datos. Para resumir, aquí van cuatro puntos principales y nuestras próximas prioridades."
    ]
  },
  "s-concl": {
    "summary": {
      "es": "FlowCV conecta datos, decisiones y resultados en un flujo abierto, trazable y accesible.",
      "en": "FlowCV connects data, analytical decisions, and results in an open, traceable, accessible workflow."
    },
    "en": [
      "Four main points summarize what FlowCV offers for high-dimensional flow cytometry. First, it integrates unmixing, hierarchical gating, multidimensional clustering and publication figures in one open graphical workflow. Second, it records every method, parameter and dependency, so parameter edits never leave outdated results. Third, it preserves the full analytical context when sharing workspaces or exporting figures and tables. Fourth, it provides accessible institutional web access for research and teaching.",
      "Our immediate priorities focus on four goals: expanding cell-by-cell comparisons against OMIQ across more laboratories, completing biological review of the renal annotations and connecting CD8 states to clinical data, validating automated gating on our own panels, and releasing the public repository together with the local Windows installer. Finally, I would like to thank the team and institutions who made this work possible."
    ],
    "es": [
      "Cuatro puntos principales resumen lo que ofrece FlowCV para citometría de flujo de alta dimensión. Primero, integra unmixing, gating jerárquico, clustering multidimensional y figuras de publicación en un solo flujo gráfico abierto. Segundo, registra cada método, parámetro y dependencia, de modo que editar parámetros bloquea la reutilización de resultados desactualizados. Tercero, conserva el contexto analítico completo al compartir workspaces o exportar figuras y tablas. Cuarto, ofrece acceso web institucional para investigación y docencia.",
      "Nuestras prioridades inmediatas se centran en cuatro metas: realizar comparaciones célula a célula contra OMIQ en más laboratorios, conectar los estados CD8 con datos clínicos, validar el gating automático en paneles propios, y liberar el repositorio público junto con el instalador local para Windows. Finalmente, quiero agradecer al equipo e instituciones que hicieron posible este trabajo."
    ]
  },
  "s-ack": {
    "summary": {
      "es": "Agradecimientos.",
      "en": "Acknowledgements."
    },
    "en": [
      "First, I want to thank the patients of Hospital Barros Luco Trudeau, whose donation made this study possible. I am grateful to our Immunoncology Laboratory team at Centro Ciencia & Vida and Universidad San Sebastián, especially Catalina Bustamante for the renal study and Alvaro Lladser for leading the group. Thanks also to the Immunology Laboratory at Universidad de Chile for access to the Aurora cytometer, and to ANID Basal, FONDECYT and FONDEQUIP for funding.\n\nThank you very much. I will be happy to take your questions."
    ],
    "es": [
      "Primero, quiero agradecer a las y los pacientes del Hospital Barros Luco Trudeau, cuya donación hizo posible este estudio. Agradezco a nuestro equipo del Laboratorio de Inmunooncología del Centro Ciencia & Vida y la Universidad San Sebastián, especialmente a Catalina Bustamante por el estudio renal y a Álvaro Lladser por liderar el grupo. Gracias también al Laboratorio de Inmunología de la Universidad de Chile por el acceso al citómetro Aurora, y a ANID Basal, FONDECYT y FONDEQUIP por el financiamiento.\n\nMuchas gracias. Con gusto respondo sus preguntas."
    ]
  },
  "s-branches": {
    "summary": {
      "es": "Con ramas paralelas se prueba si las conclusiones se mantienen al cambiar el método de corrección de batch, sin duplicar datos.",
      "en": "Parallel branches test whether conclusions hold across batch-correction methods without duplicating datasets."
    },
    "en": [
      "Parallel workflow branches allow us to test analytical sensitivity from the exact same scaled input without duplicating datasets. Here, we copy a branch and change only the batch-correction method, comparing MNN, CyCombine and Harmony, each with its own UMAP and FlowSOM. This lets us verify which biological conclusions remain consistent across methods."
    ],
    "es": [
      "Las ramas paralelas nos permiten evaluar sensibilidad analítica desde exactamente la misma entrada escalada sin duplicar datasets. Aquí copiamos una rama y cambiamos solo el método de corrección de lote, comparando MNN, CyCombine y Harmony, cada uno con su propio UMAP y FlowSOM. Esto nos permite verificar qué conclusiones biológicas se mantienen consistentes entre métodos."
    ]
  }
};
