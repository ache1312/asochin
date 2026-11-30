// Generated from final EN/ES scripts + bilingual per-slide key messages
window.DECK_NOTES = {
  "s-title": {
    "summary": {
      "es": "FlowCV hace el análisis de citometría multiparamétrica de principio a fin y guarda cada paso en un solo lugar.",
      "en": "FlowCV runs multiparameter flow cytometry analysis end to end and keeps every step in one place."
    },
    "en": [
      "Good afternoon, everyone.\n\nToday, I would like to introduce FlowCV, a free software platform we have been developing to integrate the analysis of multiparameter cytometry data."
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
      "To understand the analytical challenges of multiparameter cytometry, let's start with a simple example.\n\nIn a classic two-marker setup—say, CD4 and CD8—each cell is represented as a single point in a two-dimensional plot.",
      "Across thousands of events, several cellular populations emerge.",
      "A simple manual gate then allows us to select a population of interest.",
      "But as we add more markers to better characterize these cells, the analytical complexity grows rapidly. With just seven markers, we already have twenty-one possible pairwise plots.",
      "However, increasing the number of markers is not only an analytical challenge—it's also a technical one.\n\nIn conventional flow cytometry, fluorescence is measured within predefined wavelength bands, and spectral overlap becomes increasingly challenging as panels expand.\n\nCompensation allows us to account for fluorescence spillover, but spectral overlap remains an important constraint in panel design."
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
      "Spectral flow cytometry addresses this acquisition challenge by changing how fluorescence is measured.\n\nInstead of relying on selected emission bands, it captures fluorescence across a broad range of wavelengths.\n\nHere, we have a single T cell isolated from a renal tumor, with its fluorescence spectrum measured across sixty-four detectors.",
      "Using single-stained controls, we obtain reference spectra for each fluorophore included in our panel.",
      "Through spectral unmixing, we estimate the contribution of each fluorophore to the measured signal.\n\nThese individual fluorescence intensities allow us to characterize the phenotype of the cell based on its marker expression.",
      "This approach allows us to measure more markers simultaneously and account for autofluorescence as an additional reference signal.",
      "But by expanding what we can measure, we also expand what we need to interpret.\n\nFrom an analytical perspective, we identify three major challenges: phenotypic complexity, data reuse, and method integration."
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
      "Let's consider the first challenge: phenotypic complexity.\n\nHere, we have T cells from one of our renal tumor samples across seven markers, generating twenty-one possible pairwise plots.",
      "This illustrative gating strategy uses only two of those twenty-one pairwise plots: CD4 versus CD8 to select CD8 T cells, and canonical memory markers such as CCR7 and CD45RO to classify these cells into conventional memory populations.",
      "However, when we examine additional markers associated with T-cell exhaustion, such as PD-1, TIM-3, and CD39, approximately twenty-one percent of the CD8 T cells are triple-positive.\n\nInterestingly, ninety-seven percent of these cells fall within the effector-memory gate.\n\nThe limitation is not that the original gates are incorrect, but that they capture only part of the phenotypic information available in our data.",
      "And if we consider a fifty-marker panel, we have more than twelve hundred possible two-dimensional plots.",
      "The challenge is therefore not simply generating more plots, but integrating information across multiple markers to better resolve cellular phenotypes."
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
      "Phenotypic complexity is only one dimension of the problem.\n\nA second challenge emerges when we consider how much cytometry data a laboratory accumulates over time. Even under relatively modest conditions, a laboratory can accumulate thousands of FCS files and hundreds of millions of cellular measurements.",
      "Those raw FCS files preserve the fluorescence measurements, but reproducing even a basic separation requires the scaling, gates, and population names—the analytical context that turns raw events into annotated populations.",
      "This accumulation also creates practical challenges related to data storage.\n\nFor example, FlowRepository recently reported a temporary suspension of new experiment submissions due to storage limitations.",
      "But these accumulated datasets also represent an important scientific opportunity.\n\nThe 10,000 Immunomes Project is a particularly interesting example. By integrating and reanalyzing previously published datasets, the authors established reference profiles of the human immune system across different demographic groups, without performing a new experiment.\n\nThe scientific value of these datasets therefore extends far beyond the original experiment. Realizing that value requires preserving not only the original data, but also the analytical context."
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
      "Preserving that analytical context becomes particularly challenging when a single experiment is analyzed across multiple software environments.\n\nA typical cytometry workflow includes signal processing, gating, high-dimensional exploration, statistical analysis, and figure generation.\n\nIn our original study, for example, we used SpectroFlo for spectral unmixing, FlowJo for gating, and OMIQ for dimensionality reduction and clustering.",
      "Alternatively, these analytical steps can be performed using open-source tools.\n\nSeveral excellent methods are available for signal processing, gating, dimensionality reduction, and clustering.\n\nHowever, many of these tools require programming and operate within separate software environments.",
      "Statistical analysis and figure generation often require yet another environment, involving additional exports and imports.\n\nEach transfer introduces the need to preserve sample identities, population definitions, parameters, and other analytical metadata.",
      "This is the motivation behind FlowCV.\n\nRather than developing another isolated analytical method, our goal was to connect these different stages within a single graphical environment.\n\nFrom spectral unmixing to gating, clustering, and figure generation, each analytical step remains connected to the data and decisions that generated it."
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
      "To evaluate this approach in a real biological setting, we revisited a spectral cytometry dataset from our study of T-cell heterogeneity in clear cell renal cell carcinoma.\n\nThe study includes six untreated patients, each contributing a peripheral blood sample and a tumor sample collected at surgery.\n\nThis gives us twelve paired samples and approximately 138,000 T cells.",
      "Our seventeen-marker panel was designed to characterize different aspects of T-cell biology, including lineage, memory, tissue residency, exhaustion, regulation, cytotoxicity, and proliferation.\n\nThis combination allows us to explore cellular phenotypes beyond conventional lineage and memory classifications.",
      "In the original study, the samples were processed and acquired using a Cytek Aurora spectral cytometer.\n\nThe data were then analyzed using SpectroFlo, FlowJo, and OMIQ, resulting in twenty-three annotated T-cell clusters.\n\nThis dataset provides an opportunity to evaluate whether an integrated analytical environment can recover the biological patterns identified in our original analysis."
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
      "We begin the reanalysis by importing the twelve processed FCS files into FlowCV.\n\nThe files are organized according to their patient identity and tissue of origin, preserving the paired structure of the experiment.",
      "We can inspect the available channels and their corresponding markers directly within the platform.",
      "The dataset is then associated with an analysis workspace, where the experimental information and the analytical workflow are maintained together.",
      "This organization preserves the relationship between samples, markers, metadata, and the subsequent analysis. Next, we build the workflow."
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
      "Once the dataset is organized, we can define how those data will be analyzed. FlowCV represents the analysis as a connected graphical workflow.\n\nEach module corresponds to a specific analytical method—such as spectral unmixing and scaling—and the connections define how information moves between modules.",
      "Next, we connect batch correction and dimensionality reduction. The parameters associated with each method are recorded within the workflow, including signal processing, scaling, batch correction, dimensionality reduction, and clustering.",
      "Clustering, population review, and figure composition complete the chain. Different configurations can be saved, reviewed, shared, or executed again—so the workflow becomes an explicit record of the analytical decisions underlying our results."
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
      "Within this environment, we can also perform conventional hierarchical gating. Here, we are analyzing the tumor sample from patient five.",
      "First, we select CD4 and CD8 on the axes to separate the main T-cell lineages.",
      "Using CD4 and CD8 expression, we define our CD8 T-cell population, corresponding to fifty percent of the input cells.",
      "Within this CD8 population, we add a child gate and switch to PD-1 versus TIM-3.",
      "We then draw the double-positive gate to isolate the PD-1 and TIM-3 positive subset.",
      "The same gating hierarchy can then be applied across all twelve samples, so every file automatically inherits the parent CD8 gate.",
      "And each sample also inherits the nested PD-1 and TIM-3 double-positive gate within its CD8 T cells.",
      "Importantly, FlowCV preserves the relationship between each gate and its parent population.\n\nFor example, in this tumor sample these double-positive cells represent approximately seventy-four percent of the CD8 T cells, but only thirty-seven percent of the original input population.\n\nBoth percentages are correct, but they answer different biological questions.",
      "When we pool all twelve samples together, both denominators remain explicit—about thirty-three percent of gated CD8 T cells and sixteen percent of total input.\n\nBy explicitly preserving population definitions and denominators, we can interpret and compare these frequencies consistently."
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
      "While manual gating allows us to quantify predefined populations, high-dimensional clustering provides a complementary approach to exploring cellular heterogeneity across multiple markers simultaneously.\n\nFirst, we inspect the transformed marker distributions across blood and tumor.",
      "Next, we combine dimensionality reduction and FlowSOM clustering to characterize the T-cell landscape across our paired blood and tumor samples.",
      "Based on their marker expression profiles in the heatmap, we can annotate cellular populations associated with different functional and differentiation states.\n\nAmong CD8 T cells, we identify naive and central-memory populations, effector cells, effector-memory cells, tissue-resident cells, and populations expressing markers associated with exhaustion. Among CD4 T cells, we also identify memory, cytotoxic, resident, and regulatory populations.",
      "Comparing the distribution of these populations between blood and tumor reveals clear differences in the composition of the T-cell compartment across the two tissues.\n\nThis multidimensional approach allows us to characterize phenotypic diversity that would be difficult to resolve using a limited set of two-dimensional gates."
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
      "Translating analytical results into scientific figures is also an important part of the research workflow.\n\nHere, we focus specifically on the CD8 T-cell compartment. Using Figure Studio, we can combine multiple saved analytical outputs into a single publication-oriented figure.",
      "Panel A shows the cellular embeddings and patient-level composition across the cohort.",
      "Panel B displays the shared CD8 phenotypic map with consistent coordinates and colors.",
      "Panel C summarizes the median marker expression profiles across each annotated CD8 population.",
      "Panel D compares CD8 population frequencies between paired blood and tumor samples.",
      "The visual properties of these plots can be customized individually or collectively. We have also incorporated a Figure assistant that allows users to describe visual changes—such as axis labels, color maps, or point sizes—using natural language, with every change reviewed before it is applied.",
      "Importantly, modifying the appearance of a figure does not modify the underlying analytical results.\n\nThe figure remains connected to the data and analytical outputs from which it was generated, ready to export directly."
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
      "Connecting analytical results also means understanding what happens when an analytical decision changes.\n\nHere, we have an existing workflow containing dimensionality reduction and FlowSOM clustering.",
      "We change a single parameter in the FlowSOM module, increasing the number of groups from six to eight.",
      "FlowCV identifies which parts of the workflow are affected by this modification.\n\nBecause the dimensionality reduction was computed independently of the clustering result, it does not need to be recomputed. Only the affected clustering step is executed again, while downstream outputs remain unavailable for reuse until their dependencies are updated.",
      "In this example, the updated clustering is computed in approximately five seconds.\n\nWe also evaluated this behavior by changing a scaling parameter earlier in the workflow, which affected approximately one-third of the cellular group assignments. When only the dependent steps were recomputed, the resulting labels and exported data matched those obtained by recomputing the entire workflow.\n\nReproducibility is therefore not just about recording what was done, but ensuring every result remains consistent with the analytical decisions that generated it."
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
      "Beyond reproducing an existing analysis, we wanted to examine what these data could reveal about T-cell heterogeneity across individual patients.\n\nHere, we focus on the relationship between exhausted and progenitor-like CD8 T-cell populations along an inferred phenotypic trajectory.",
      "Comparing blood and tumor densities along this trajectory shows strong enrichment of the exhausted end in tumor.\n\nAs a biological consistency check, the direction of the blood–tumor differences agrees with the original analysis in all six patients.",
      "When we examine the distribution of these populations individually, we observe substantial differences across patients.\n\nSome tumors exhibit a much stronger representation of exhausted CD8 T cells relative to progenitor-like populations, whereas others exhibit a different balance—heterogeneity that aggregated frequencies can obscure.",
      "Projecting this trajectory onto the 3D CD8 map confirms the consistency of the biological patterns recovered by FlowCV across the cohort."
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
      "Population frequencies describe how abundant different cellular states are, but they do not directly describe the phenotypic relationships between those states.\n\nTo explore these relationships, we performed trajectory inference within the CD8 T-cell compartment.\n\nUsing naive CD8 T cells as the root, we identified four major inferred trajectories.\n\nDuring the visualization\n\nThese trajectories connect naive cells with effector, central-memory, tissue-resident memory, and exhausted tissue-resident phenotypes.\n\nBy examining the distribution of blood and tumor cells along each trajectory, we can investigate how these phenotypic states are represented across the two tissues.\n\nThe trajectories should not be interpreted as direct evidence of cellular lineage or experimentally observed differentiation.\n\nInstead, they provide a framework for exploring the relationships between cellular phenotypes based on their measured marker expression."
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
      "We can explore this phenotypic organization in greater detail by combining different representations of the same single-cell dataset.\n\nHere, we have an interactive map of approximately sixty-nine thousand CD8 T cells.\n\nCell type\n\nWe can visualize the annotated cellular populations and examine their phenotypic organization.\n\nTissue\n\nWe can switch to tissue origin to explore how blood and tumor cells are distributed across the same cellular landscape.\n\nPseudotime\n\nWe can visualize the inferred pseudotime associated with the different trajectories, allowing us to explore the progression of marker expression across phenotypic states.\n\nMarker\n\nAnd we can examine the expression of individual markers directly within the same representation.\n\nThis allows us to investigate cellular identity, tissue origin, functional marker expression, and inferred phenotypic relationships without losing the connection between these different layers of information.\n\nRather than viewing each analytical result in isolation, we can explore them as complementary representations of the same cellular landscape."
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
      "FlowCV is designed to support different research environments, with deployment options adapted to their computational infrastructure and data requirements.\n\nWeb access\n\nThe web platform is available through Fundación Ciencia & Vida.\n\nResearchers can register using their institutional email address, obtain free academic access, and begin analyzing their own FCS files.\n\nWe have already incorporated institutional access from Chile and several other countries.",
      "Self-hosted deployment\nFor laboratories that require greater control over their computational infrastructure and data, FlowCV also supports a self-hosted architecture based on Docker.\n\nThis allows institutions to manage their own users, projects, and data within their local infrastructure.",
      "Windows version\nWe are also developing a standalone Windows version, which will include the computational dependencies required to perform analyses locally.\n\nOur objective is to make high-dimensional cytometry analysis accessible without requiring users to configure separate programming environments or transfer their data to external services."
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
      "The increasing measurement capacity of flow cytometry creates new opportunities to characterize cellular heterogeneity, but also introduces important analytical challenges.\n\nWith FlowCV, we aim to address these challenges through four main contributions.\n\nIntegrated methods\n\nFirst, by connecting different analytical methods, from spectral unmixing and gating to high-dimensional clustering and figure generation, within a single graphical workflow.\n\nRecorded analytical decisions\n\nSecond, by preserving analytical parameters and dependencies, ensuring that results remain consistent with the decisions that generated them.\n\nShared analytical context\n\nThird, by allowing datasets and workflows to be shared together, preserving the information needed to review, reproduce, or extend an existing analysis.\n\nResearch and teaching access\n\nAnd fourth, by providing an accessible analytical environment for research and teaching, without requiring programming experience.",
      "Our ongoing priorities include extending validation across additional datasets and laboratories, performing more detailed comparisons with established analytical platforms, and integrating cellular phenotypes with clinical outcomes.\n\nWe are also working toward the public release of the code and the standalone Windows installer.\n\nUltimately, our goal is not simply to integrate more computational methods, but to preserve the connection between experimental data, analytical decisions, and biological interpretation."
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
      "Finally, I would like to acknowledge all the people and institutions that made this work possible.\n\nFirst, the patients from Hospital Barros Luco Trudeau who generously donated their blood and tumor samples for research.\n\nI would also like to thank our collaborators, the members of our laboratory, and everyone who contributed to the experimental work, computational analysis, and development of this platform.\n\nI would like to acknowledge Fundación Ciencia & Vida, Universidad San Sebastián, our collaborators at Universidad de Chile, and the funding agencies that supported this research.\n\nThank you very much for your attention."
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
