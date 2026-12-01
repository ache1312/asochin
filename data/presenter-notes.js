// Generated for 17-slide ASOCHIN deck + bilingual per-slide key messages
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
  "s-spec": {
    "summary": {
      "en": "Spectral unmixing decomposes a 64-detector mixed signal into one clean intensity per marker; FlowCV supports conventional too, here we focus on spectral.",
      "es": "El unmixing descompone la señal mezclada de 64 detectores en 1 intensidad limpia por marcador; FlowCV soporta convencional, pero hoy nos enfocamos en espectral."
    },
    "en": [
      "Spectral flow cytometry removes the optical ceiling of conventional panels by measuring the full emission spectrum of every cell.\n\nHere is one real T cell from a renal tumor, measured across sixty-four detectors—what we see is a single mixed fluorescence fingerprint.",
      "Using single-stain controls, we obtain the pure reference signature of each fluorophore in the panel—here, eighteen reference signatures plus autofluorescence.",
      "Spectral unmixing mathematically decomposes that mixed curve into one clean intensity per fluorophore, colored here by each dye’s real emission spectrum.",
      "This lets us measure far more markers in a single tube and treat autofluorescence as its own reference signal.\n\nFlowCV supports conventional cytometry too, but today we focus on spectral cytometry.",
      "Expanding what we measure shifts the bottleneck from acquisition to analysis, creating three challenges: phenotypic complexity, high-volume data & reuse, and method integration."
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
      "en": "Labs generate big cytometry volumes (thousands of files, millions of cells); scaling analysis and reusing cohorts requires keeping .fcs, .wsp, and context linked.",
      "es": "Los laboratorios acumulan grandes volúmenes de datos; escalar el análisis y reutilizar cohortes exige conservar .fcs, .wsp y el contexto analítico."
    },
    "en": [
      "Phenotypic complexity is only one dimension of the problem.\n\nThe second analytical challenge is scale: even a single active lab easily accumulates thousands of FCS files and hundreds of millions of cells—big data that is hard to process, compare, and keep consistent across studies.",
      "Raw FCS files preserve measurements, but analyzing and reusing big cohorts requires keeping the scaling, gates, .wsp workspaces, and annotations linked to the data.",
      "This volume also creates practical storage constraints—FlowRepository recently had to temporarily suspend new uploads due to storage limits.",
      "Projects like 10,000 Immunomes show what becomes possible when we can analyze large volumes and reuse published cohorts together—provided we preserve .fcs, .wsp, and the full analytical context."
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
      "Preserving that analytical context becomes particularly challenging when one experiment spans multiple commercial tools.\n\nIn our original study, we used SpectroFlo for unmixing, FlowJo for gating, and OMIQ for UMAP and FlowSOM—meaning a lab ends up paying for two or three separate commercial licenses every year.",
      "Alternatively, these analytical steps can be performed using open-source tools.\n\nSeveral excellent methods are available for signal processing, gating, dimensionality reduction, and clustering.\n\nHowever, many of these tools require programming and operate within separate software environments.",
      "And on top of that, statistical analysis and publication figures usually require yet another paid tool like GraphPad Prism—or Excel, matplotlib, or ggplot2—forcing extra exports and imports that break traceability.",
      "This is the motivation behind FlowCV.\n\nIn one open graphical workflow—free for academia—we connect .fcs and .wsp import, spectral unmixing, gating, clustering, statistics, and linked publication figures."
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
  "s-rccsteps": {
    "summary": {
      "es": "Con los 17 marcadores a la vez, el principal cambio de sangre a tumor es la expansión de las CD8 residentes agotadas (de menos de 1 % a cerca de un tercio de las T).",
      "en": "Using all 17 markers together, the main blood-to-tumor shift is the expansion of resident exhausted CD8 T cells (from <1% to ~one third of T cells)."
    },
    "en": [
      "While manual gating allows us to quantify predefined populations, high-dimensional clustering provides a complementary approach to exploring cellular heterogeneity across multiple markers simultaneously.\n\nFirst, we inspect the transformed marker distributions across blood and tumor.",
      "Next, we combine dimensionality reduction and FlowSOM clustering to characterize the T-cell landscape across our paired blood and tumor samples.",
      "Based on their marker expression profiles in the heatmap, we can annotate cellular populations associated with different functional and differentiation states.\n\nAmong CD8 T cells, we identify naive and central-memory populations, TEMRA cells, effector-memory cells, tissue-resident cells, and populations expressing markers associated with exhaustion. Among CD4 T cells, we also identify memory, cytotoxic, resident, and regulatory populations.",
      "Comparing the distribution of these populations between blood and tumor reveals clear differences in the composition of the T-cell compartment across the two tissues.\n\nThis multidimensional approach allows us to characterize phenotypic diversity that would be difficult to resolve using a limited set of two-dimensional gates."
    ],
    "es": [
      "Cuando analizamos juntas las ciento treinta y ocho mil células T y las doce muestras, el flujo conecta cuatro vistas complementarias. Primero, inspeccionamos las distribuciones transformadas y los umbrales de positividad por tejido. Aquí CD69 aumenta de cinco por ciento en sangre a sesenta y dos por ciento en tumor, reflejando activación y residencia tisular.",
      "Segundo, UMAP resume la estructura fenotípica global mientras FlowSOM agrupa células usando los diecisiete marcadores a la vez. Como sabemos en citometría, ni la posición en UMAP ni el color de un clúster definen por sí solos una población celular.",
      "Tercero, la anotación biológica se basa directamente en este heatmap de expresión mediana por marcador, comparando los perfiles de cada clúster con los del estudio original.",
      "Cuarto, mostramos las medianas pareadas de sangre y tumor de los seis pacientes justo al lado de cada clúster. La diferencia más grande es la población CD8 residente exhausta, que aumenta de menos de uno por ciento en sangre a cerca de un tercio de las células T en tumor. Al mismo tiempo, las CD8 TEMRA circulantes disminuyen de treinta y dos a cinco por ciento.\n\nAntes de explorar las diferencias de CD8 entre pacientes individuales, les mostraré en dos minutos cómo FlowCV construye figuras de publicación enlazadas y controla dependencias cuando cambia un parámetro."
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
      "en": "A rotating 3D CD8 UMAP makes the inferred naive-to-exhausted phenotypic trajectory intuitive to explore.",
      "es": "El UMAP 3D giratorio de células CD8 permite explicar cómodamente la trayectoria inferida desde vírgenes hasta residentes agotadas."
    },
    "en": [
      "Now let’s look closely at the CD8 T-cell compartment on this rotating 3D UMAP, colored by inferred pseudotime from naive to tumor-resident exhausted states.\n\nInstead of crowding the view with histograms, the 3D embedding lets us follow the full phenotypic progression clearly: starting at CCR7 and TCF-1 positive naive and progenitor cells, moving through PD-1 and CD69 activation and tissue residence, and ending at the TIM-3, CD39, and Ki-67 positive exhausted state enriched in the tumor."
    ],
    "es": [
      "Aquí nos concentramos cómodamente en el UMAP 3D giratorio de células T CD8 coloreado por pseudotiempo inferido.\n\nPodemos seguir con claridad toda la progresión fenotípica: desde las células vírgenes y progenitoras CCR7⁺ TCF-1⁺, pasando por activación y residencia tisular con PD-1 y CD69, hasta el extremo tumoral agotado y proliferativo TIM-3⁺ CD39⁺ Ki-67⁺."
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
  "s-workflow": {
    "summary": {
      "en": "FlowCV loads raw .fcs or FlowJo .wsp files into one complete, connected workflow from unmixing to publication figures.",
      "es": "FlowCV carga .fcs crudos o .wsp de FlowJo en un flujo completo conectado, desde el unmixing hasta las figuras."
    },
    "en": [
      "Instead of building a pipeline across separate programs, here is the complete workflow already loaded in FlowCV—from raw .fcs or FlowJo .wsp import all the way to linked publication figures.",
      "Upstream, every preparation step—Spectral Unmixing, arcsinh scaling, and Batch Correction—is an explicit module that records its method and parameters.",
      "Downstream, UMAP, FlowSOM clustering, population review, and Figure Studio stay directly connected to the same dataset. Let’s zoom into the two critical preprocessing modules: Spectral Unmixing and Batch Correction."
    ],
    "es": [
      "En lugar de armar el análisis en programas separados, aquí vemos el flujo completo ya cargado en FlowCV, desde la importación de .fcs o .wsp hasta las figuras.",
      "Aguas arriba, Spectral Unmixing, escalado arcsinh y corrección de batch quedan como módulos explícitos con sus parámetros guardados.",
      "Aguas abajo, UMAP, FlowSOM, revisión de poblaciones y Figure Studio permanecen conectados al mismo dataset. Veamos primero el módulo de Unmixing y luego Batch Correction."
    ]
  },
  "s-unmixing": {
    "summary": {
      "en": "Spectral Unmixing Studio loads all controls (OLS/WLS + AF, SpectroFlo/.wsp import) and resolves 64 raw detectors into clean per-marker signals.",
      "es": "Spectral Unmixing Studio carga todos los controles (OLS/WLS + AF, importación SpectroFlo/.wsp) y transforma 64 detectores crudos en señales limpias por marcador."
    },
    "en": [
      "Inside Spectral Unmixing Studio, all single-stain and autofluorescence controls are loaded in one place—and we can also import reference matrices directly from SpectroFlo or FlowJo .wsp files.",
      "FlowCV supports OLS and WLS unmixing solvers with autofluorescence extraction, automatically computing the signature similarity matrix and flagging any residual or collinearity issues across 64 detectors.",
      "Here is the before and after of spectral unmixing on a real tumor T cell: sixty-four overlapping raw detectors on the left are cleanly resolved into eighteen marker intensities on the right, with an R-squared of 0.9996—ready for scaling and batch correction."
    ],
    "es": [
      "En Spectral Unmixing Studio cargamos todos los controles single-stain y de autofluorescencia en un solo lugar, o importamos directamente desde SpectroFlo o .wsp.",
      "FlowCV ofrece métodos OLS y WLS con extracción de autofluorescencia, matriz de similitud de firmas y control de residuos sobre los 64 detectores.",
      "Aquí vemos el antes y después del unmixing en una célula T tumoral real: los 64 detectores crudos mezclados a la izquierda se resuelven en 18 intensidades limpias por marcador a la derecha (R² = 0.9996)."
    ]
  },
  "s-batch": {
    "summary": {
      "en": "FlowCV offers 8 batch-correction methods; testing MNN, CyCombine, and Harmony in parallel recovers Cata’s OMIQ results (6/6 patients, r = 0.91 CD8 / 0.96 CD4).",
      "es": "FlowCV ofrece 8 métodos de corrección de batch; probando MNN, CyCombine y Harmony en paralelo recuperamos los resultados de Cata en OMIQ (6/6 pacientes, r = 0.91 CD8 / 0.96 CD4)."
    },
    "en": [
      "Next is batch correction. FlowCV integrates eight batch-correction methods—MNN, MNN robust, fastMNN, CyCombine, Harmony, CytoNorm, GaussNorm, and fdaNorm—and lets us test alternatives in parallel branches without duplicating data. Here we tested three: MNN, CyCombine, and Harmony.",
      "Using MNN aligned inter-patient technical shifts while preserving the biological blood-versus-tumor T-cell enrichment across all six patients.",
      "When we compare the FlowCV result directly against Catalina’s original OMIQ analysis, the direction of blood–tumor shifts agrees in six out of six patients, with a median marker-profile correlation of r = 0.91 across CD8 clusters and r = 0.96 across CD4 clusters."
    ],
    "es": [
      "El siguiente paso clave es la corrección de efecto batch. FlowCV integra ocho métodos —MNN, MNN robust, fastMNN, CyCombine, Harmony, CytoNorm, GaussNorm y fdaNorm— y permite probarlos en ramas paralelas sin duplicar datos. Aquí probamos tres: MNN, CyCombine y Harmony.",
      "Con MNN alineamos las variaciones técnicas entre pacientes preservando las diferencias biológicas entre sangre y tumor en los seis pacientes.",
      "Al comparar el resultado de FlowCV contra el análisis original de Cata en OMIQ, la dirección de los cambios sangre–tumor concuerda en 6 de 6 pacientes, con correlación de perfiles de marcadores r = 0.91 en CD8 y r = 0.96 en CD4."
    ]
  }
};
