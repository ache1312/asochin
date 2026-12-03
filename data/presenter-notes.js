// FlowCV · ASOCHIN 2026 speaker script (17 slides + R1 backup) · EN & ES
// Written in the calm, direct, transparent scientific style of the 19-slide reference guide,
// adapted to the 17-slide deck with subtle per-slide conclusions and zero next-slide spoilers.
window.DECK_NOTES = {
  "s-title": {
    "summary": {
      "en": "FlowCV is an open platform for running multiparameter flow cytometry analyses from start to finish in one place.",
      "es": "FlowCV es una plataforma abierta para ejecutar análisis de citometría multiparamétrica de principio a fin en un solo lugar."
    },
    "en": [
      "Thank you. Today I'm going to show you FlowCV, an open platform we've been developing to run high-dimensional flow cytometry analyses from start to finish in one place, free for academia."
    ],
    "es": [
      "Muchas gracias. Hoy les voy a mostrar FlowCV, una plataforma abierta que estamos desarrollando para ejecutar análisis de citometría de flujo de alta dimensión de principio a fin en un solo lugar, gratuita para la academia."
    ],
    "cues": {
      "en": [{}],
      "es": [{}]
    }
  },
  "s-spec": {
    "summary": {
      "en": "64-detector spectral unmixing resolves fluorescence intensities across 18 signatures, shifting the main limitation from acquisition to data analysis.",
      "es": "El unmixing espectral en 64 detectores estima las intensidades de 18 firmas, trasladando la limitación principal desde la adquisición al análisis."
    },
    "en": [
      "Here is a real T cell from our clear cell renal carcinoma study, measured simultaneously across 64 detectors as one combined fluorescence spectrum.",
      "Single-stain controls provide 18 reference spectra for this panel: 17 markers plus the viability dye, along with cellular autofluorescence.",
      "Spectral unmixing decomposes that combined curve into one fluorescence intensity per marker.\n\nOnce those signals are separated, we can read the cell's phenotype on the right, here a tumor-resident exhausted CD8 T cell.",
      "By resolving full emission signatures and autofluorescence, spectral cytometry lets us measure far more markers in a single tube. FlowCV works with conventional panels too, though today we focus on spectral data.\n\nHowever, this requires well-matched single-stain controls and leaves us with far more dimensions to analyze together.",
      "The bottleneck is no longer acquisition. It is data analysis, shaped by three challenges: phenotypic complexity, data reintegration, and workflow fragmentation."
    ],
    "es": [
      "Aquí vemos una célula T real de nuestro estudio de carcinoma renal de células claras, medida simultáneamente en 64 detectores como un solo espectro combinado de fluorescencia.",
      "Los controles de tinción individual entregan 18 espectros de referencia para este panel: 17 marcadores más el marcador de viabilidad, junto con la autofluorescencia celular.",
      "El unmixing espectral descompone esa curva combinada en una intensidad de fluorescencia por marcador.\n\nUna vez separadas esas señales, podemos leer a la derecha el fenotipo de la célula: aquí, una célula T CD8 residente agotada de tumor.",
      "Al resolver las firmas de emisión completas y la autofluorescencia, la citometría espectral nos permite medir muchos más marcadores en un solo tubo. FlowCV también funciona con paneles convencionales, aunque hoy nos enfocamos en datos espectrales.\n\nSin embargo, esto requiere controles single-stain bien pareados y nos deja con muchas más dimensiones que analizar en conjunto.",
      "El cuello de botella ya no es la adquisición, sino el análisis de datos, marcado por tres desafíos: complejidad fenotípica, reintegración de datos y fragmentación de flujos."
    ],
    "cues": {
      "en": [{}, {}, {}, {}, {}],
      "es": [{}, {}, {}, {}, {}]
    }
  },
  "s-dims": {
    "summary": {
      "en": "17 markers generate 136 pairwise 2D plots and 50 markers generate 1,225, so manual 2D gating leaves most marker combinations unseen.",
      "es": "17 marcadores generan 136 gráficos 2D y 50 marcadores generan 1.225, por lo que el gating manual 2D deja sin ver casi todo el panel."
    },
    "en": [
      "Here we have a single real tumor sample from our renal study with all 17 markers plotted in pairwise 2D views.\n\nEven a 17-marker spectral panel already generates 136 plots, which overflow the screen. Manual gating can only inspect a handful of marker pairs.",
      "With 50 markers, recent spectral panels like OMIP-102 generate 1,225 possible 2D plots per sample.\n\nOur entire 17-marker panel represents only 11% of that matrix.",
      "In practice, sequential 2D plots only test the few marker combinations we already expect to check.\n\nExploring the rest of the panel objectively requires explicit criteria complemented by multidimensional analysis."
    ],
    "es": [
      "Aquí tenemos una sola muestra real de tumor de nuestro estudio renal con los 17 marcadores graficados de a pares en 2D.\n\nIncluso un panel espectral de 17 marcadores ya genera 136 gráficos que desbordan la pantalla, y el gating manual solo puede revisar un puñado de pares.",
      "Con 50 marcadores, paneles espectrales recientes como OMIP-102 generan 1.225 gráficos 2D posibles por muestra.\n\nTodo nuestro panel de 17 marcadores equivale apenas al 11% de esa matriz.",
      "En la práctica, los gráficos 2D secuenciales solo prueban las pocas combinaciones que ya esperábamos revisar.\n\nExplorar el resto del panel de forma objetiva requiere criterios explícitos complementados con análisis multidimensional."
    ],
    "cues": {
      "en": [{}, {}, {}],
      "es": [{}, {}, {}]
    }
  },
  "s-gold": {
    "summary": {
      "en": "Saving FCS files preserves raw detector intensities, but reproducing or reusing a study requires keeping five analytical context layers linked to the files.",
      "es": "Guardar archivos FCS preserva las intensidades crudas, pero reproducir o reutilizar un estudio exige mantener vinculadas las cinco capas de contexto analítico."
    },
    "en": [
      "Saving FCS files preserves the raw detector intensities, which is only the tip of the iceberg.\n\nReproducing an analysis also requires spectral unmixing and autofluorescence, scaling cofactors, gating hierarchies, high-dimensional parameters, and biological labels. None of those decisions are stored inside an FCS file.\n\nMeanwhile, a single active lab easily accumulates around 14,000 FCS files and 4 billion cells over 10 years.",
      "That volume is already a real limit, not only in each lab, but across public repositories too. Just this October, FlowRepository had to temporarily pause new uploads as its servers ran out of space.\n\nYet we spend most of that storage archiving raw FCS files alone, detached from the decisions needed to reproduce them.",
      "That missing context is what determines whether archived data can actually be reused. Projects like 10,000 Immunomes show how valuable it is to reanalyze and reintegrate published cytometry data across millions of cells.\n\nScaling that kind of reintegration only works when the FCS files and their analytical context stay linked."
    ],
    "es": [
      "Guardar archivos FCS preserva las intensidades crudas de los detectores, pero eso es solo la punta del iceberg.\n\nReproducir un análisis requiere además el unmixing espectral y la autofluorescencia, los cofactores de escalado, la jerarquía de gates, los parámetros multidimensionales y las etiquetas biológicas. Ninguna de esas decisiones queda guardada dentro de un archivo FCS.\n\nMientras tanto, un solo laboratorio activo acumula fácilmente unos 14.000 archivos FCS y 4.000 millones de células en 10 años.",
      "Ese volumen ya es un límite real, no solo en cada laboratorio, sino también en los repositorios públicos. Este octubre, FlowRepository tuvo que pausar temporalmente nuevas cargas al quedarse sin espacio en sus servidores.\n\nSin embargo, destinamos la mayor parte de ese almacenamiento a archivar solo archivos FCS crudos, desligados de las decisiones necesarias para reproducirlos.",
      "Ese contexto faltante es lo que determina si los datos archivados realmente pueden reutilizarse. Proyectos como 10,000 Immunomes muestran lo valioso que es reanalizar y reintegrar datos de citometría publicados en millones de células.\n\nEscalar ese tipo de reintegración solo funciona cuando los archivos FCS y su contexto analítico permanecen unidos."
    ],
    "cues": {
      "en": [{}, {}, {}],
      "es": [{}, {}, {}]
    }
  },
  "s-gap": {
    "summary": {
      "en": "Splitting analysis across paid licenses or custom scripts detaches final figures from cells; FlowCV unifies the graphical workflow free for academia.",
      "es": "Repartir el análisis entre licencias comerciales o scripts desconecta las figuras de las células; FlowCV integra todo el flujo gráfico gratis para la academia."
    },
    "en": [
      "In our original renal carcinoma study, the commercial workflow used three separate programs: SpectroFlo for unmixing, FlowJo for gating, and OMIQ for UMAP and FlowSOM.\n\nEvery transfer between programs requires keeping files, metadata and population labels consistent, while maintaining 2 to 3 paid licenses per lab.",
      "Open-source tools like Honeychrome, AutoSpectral, flowCore, FlowKit, CATALYST and FlowSOM are transparent and free.\n\nHowever, combining them requires programming skills and ongoing maintenance to keep the pipeline working.",
      "In both cases, count tables are usually exported to GraphPad Prism, Excel, ggplot2 or matplotlib for statistics and figures.\n\nAt that step, we lose the direct link between the final figure and the gating or clustering decisions behind it.",
      "FlowCV integrates all of these stages in one open graphical workflow, free for academia, from raw FCS and FlowJo workspaces through unmixing, gating, clustering, statistics and linked publication figures."
    ],
    "es": [
      "En nuestro estudio original de carcinoma renal, el flujo comercial usó tres programas separados: SpectroFlo para unmixing, FlowJo para gating y OMIQ para UMAP y FlowSOM.\n\nCada traspaso entre programas exige mantener consistentes archivos, metadatos y etiquetas, además de sostener 2 a 3 licencias pagas por laboratorio.",
      "Herramientas abiertas como Honeychrome, AutoSpectral, flowCore, FlowKit, CATALYST y FlowSOM son transparentes y gratuitas.\n\nSin embargo, combinarlas requiere programar y mantener los scripts de forma constante para que el flujo siga funcionando.",
      "En ambos casos, las tablas de conteo suelen exportarse a GraphPad Prism, Excel, ggplot2 o matplotlib para estadística y figuras.\n\nEn ese paso perdemos el vínculo directo entre la figura final y las decisiones de gating o clustering que la generaron.",
      "FlowCV integra todas estas etapas en un solo flujo gráfico abierto y gratuito para la academia, desde archivos FCS y workspaces de FlowJo hasta unmixing, gating, clustering, estadística y figuras vinculadas."
    ],
    "cues": {
      "en": [{}, {}, {}, {}],
      "es": [{}, {}, {}, {}]
    }
  },
  "s-rcc": {
    "summary": {
      "en": "Test cohort: 6 untreated ccRCC patients from Hospital Barros Luco Trudeau with paired blood and tumor (12 samples, ~138,000 T cells, 17 markers).",
      "es": "Cohorte de prueba: 6 pacientes con ccRCC del Hospital Barros Luco Trudeau con sangre y tumor pareados (12 muestras, ~138.000 células T, 17 marcadores)."
    },
    "en": [
      "To test this workflow on real data, we used a cohort of 6 untreated patients with clear cell renal cell carcinoma operated at Hospital Barros Luco Trudeau.\n\nEach patient contributed paired blood and tumor at surgery, giving 12 samples and 138,000 T cells, with the patient kept as the biological unit.",
      "The 17-marker spectral panel covers lineage, memory, tissue residence, exhaustion, regulation, cytotoxicity, proliferation and migration across T-cell subsets, rather than coexpression in a single cell.",
      "The experimental work and original 2025 analysis were led by Catalina Bustamante. Samples were acquired on a Cytek Aurora and analyzed across SpectroFlo, FlowJo and OMIQ, giving us a complete real-world reference."
    ],
    "es": [
      "Para probar este flujo en datos reales, usamos una cohorte de 6 pacientes sin tratamiento previo con carcinoma renal de células claras operados en el Hospital Barros Luco Trudeau.\n\nCada paciente aportó sangre y tumor pareados en cirugía, dando 12 muestras y 138.000 células T, manteniendo al paciente como unidad biológica.",
      "El panel espectral de 17 marcadores cubre linaje, memoria, residencia tisular, agotamiento, regulación, citotoxicidad, proliferación y migración a través de distintos subtipos de células T, no coexpresión en una sola célula.",
      "El trabajo experimental y el análisis original de 2025 fueron liderados por Catalina Bustamante. Las muestras se adquirieron en un Cytek Aurora y se analizaron con SpectroFlo, FlowJo y OMIQ, entregándonos una referencia real completa."
    ],
    "cues": {
      "en": [{}, {}, {}],
      "es": [{}, {}, {}]
    }
  },
  "s-workflow": {
    "summary": {
      "en": "In the FlowCV workspace, all 8 modules from raw .fcs or FlowJo .wsp files to linked figures record every method, parameter and dependency.",
      "es": "En el workspace de FlowCV, los 8 módulos desde archivos .fcs o .wsp de FlowJo hasta las figuras registran cada método, parámetro y dependencia."
    },
    "en": [
      "In the FlowCV workspace, the complete renal carcinoma workflow runs inside one connected graph.\n\nWe can import raw FCS files directly or bring in an existing FlowJo .wsp file. All 8 analytical modules stay linked without manual exports between steps.",
      "Upstream, spectral unmixing, arcsinh scaling and batch correction act as explicit modules where every chosen method, parameter and input is recorded.",
      "Downstream, UMAP, FlowSOM, population review and Figure Studio stay connected to those upstream inputs.\n\nIf an earlier parameter changes, the dependency graph tracks it automatically so outdated results are not reused silently."
    ],
    "es": [
      "En el workspace de FlowCV, el flujo completo del estudio de carcinoma renal corre dentro de un solo grafo conectado.\n\nPodemos importar archivos FCS crudos directamente o cargar un archivo .wsp existente de FlowJo. Los 8 módulos analíticos permanecen enlazados sin exportaciones manuales entre etapas.",
      "Aguas arriba, el unmixing espectral, el escalado arcsinh y la corrección de batch operan como módulos explícitos donde quedan registrados el método, los parámetros y la entrada.",
      "Aguas abajo, UMAP, FlowSOM, la revisión de poblaciones y Figure Studio siguen conectados a esas entradas previas.\n\nSi cambia un parámetro anterior, el grafo de dependencias lo detecta automáticamente para evitar reutilizar resultados desactualizados."
    ],
    "cues": {
      "en": [{}, {}, {}],
      "es": [{}, {}, {}]
    }
  },
  "s-unmixing": {
    "summary": {
      "en": "Spectral Unmixing Studio offers 2 validated methods, 64-detector signature QC (0 warnings), and clean CD45RO vs CX3CR1 separation in 3 ccRCC patients.",
      "es": "Spectral Unmixing Studio ofrece 2 métodos validados, QC de firmas en 64 detectores (0 alertas) y separación limpia de CD45RO vs CX3CR1 en 3 pacientes."
    },
    "en": [
      "In Spectral Unmixing Studio, we keep the method selection focused on 2 validated options: FlowCV reference windows with median estimation, evaluated here across all 12 renal cancer samples, and Honeychrome reference.\n\nAll 64 Cytek Aurora detectors, single-stain controls and autofluorescence extraction stay configured in one reproducible module.",
      "Before applying the unmixing matrix, the diagnostics panel checks the normalized reference spectra across all 64 detectors alongside the cosine similarity matrix.\n\nIn this panel, 0 channels require review and 0 fluorophore pairs are critically similar.",
      "Here we see the before-and-after result on CD45RO versus CX3CR1 across 3 independent patients.\n\nStrong 45-degree spillover in the raw V13-A and V15-A detectors resolves into clean orthogonal populations consistently across P1, P2 and P3."
    ],
    "es": [
      "En Spectral Unmixing Studio mantenemos la selección enfocada en 2 opciones validadas: ventanas de referencia por mediana de FlowCV, evaluado aquí en las 12 muestras renales, y Honeychrome de referencia.\n\nLos 64 detectores del Cytek Aurora, los controles single-stain y la extracción de autofluorescencia quedan configurados en un solo módulo reproducible.",
      "Antes de aplicar la matriz de unmixing, el panel de diagnóstico revisa los espectros de referencia normalizados en los 64 detectores junto con la matriz de similitud coseno.\n\nEn este panel hay 0 canales por revisar y 0 pares de fluoróforos críticamente similares.",
      "Aquí vemos el antes y después en CD45RO frente a CX3CR1 en 3 pacientes independientes.\n\nEl fuerte spillover a 45 grados en los detectores crudos V13-A y V15-A se resuelve en poblaciones ortogonales limpias de forma consistente en P1, P2 y P3."
    ],
    "cues": {
      "en": [{}, {}, {}],
      "es": [{}, {}, {}]
    }
  },
  "s-batch": {
    "summary": {
      "en": "One workflow branches across 6 batch, 8 embedding and 4 clustering methods without duplicating files, reproducing our 2025 OMIQ CD8 analysis (12/12 populations, r = 0.999).",
      "es": "Un solo workflow ramifica 6 métodos de batch, 8 de embedding y 4 de clustering sin duplicar archivos y reproduce nuestro análisis OMIQ 2025 (12/12 poblaciones, r = 0,999)."
    },
    "en": [
      "In the same workspace, a workflow grows linearly and branches in parallel from one unmixed, scaled input without duplicating FCS files.\n\nFrom the Modules panel, we can compare 6 batch-correction methods, 8 embedding algorithms and 4 clustering methods side by side. Here we branched MNN, CyCombine and Harmony into UMAP and FlowSOM to test how consistent the results remain across methods.",
      "Comparing the full pipelines on 36,894 tumor CD8 T cells, FlowCV starting from raw FCS sits on the left and our 2025 SpectroFlo, FlowJo and OMIQ analysis sits on the right under the exact same 12-population legend.\n\nFlowCV recovers all 12 populations from scratch. Both 14-marker profiles and population abundances correlate at r = 0.999, with a median difference of 0.4 percentage points across all 6 patients.\n\nOne open workflow reproduces our entire three-tool 2025 analysis."
    ],
    "es": [
      "En el mismo workspace, un workflow crece linealmente y abre ramas paralelas desde una sola entrada con unmixing y escalado sin duplicar archivos FCS.\n\nDesde el panel de módulos podemos comparar lado a lado 6 métodos de corrección de batch, 8 algoritmos de embedding y 4 métodos de clustering. Aquí ramificamos MNN, CyCombine y Harmony hacia UMAP y FlowSOM para verificar la consistencia entre métodos.",
      "Al comparar ambos flujos completos en 36.894 células T CD8 tumorales, FlowCV desde FCS crudos está a la izquierda y nuestro análisis 2025 en SpectroFlo, FlowJo y OMIQ está a la derecha bajo exactamente la misma leyenda de 12 poblaciones.\n\nFlowCV recupera las 12 poblaciones desde cero. Tanto los perfiles de 14 marcadores como las abundancias correlacionan con r = 0,999, con una diferencia mediana de 0,4 puntos porcentuales en los 6 pacientes.\n\nUn solo flujo abierto reproduce por completo nuestro análisis 2025 de tres programas."
    ],
    "cues": {
      "en": [{}, {}],
      "es": [{}, {}]
    }
  },
  "s-figstudio": {
    "summary": {
      "en": "Figure Studio builds 30 native cytometry plot types directly from saved outputs, syncs panels in Compare Groups, and exports to SVG, PDF, .pptx, Prism and 3D HTML.",
      "es": "Figure Studio crea 30 tipos de gráficos nativos directo desde resultados guardados, sincroniza paneles en Compare Groups y exporta a SVG, PDF, .pptx, Prism y 3D HTML."
    },
    "en": [
      "In Figure Studio, publication plots are built directly from saved analysis outputs without exporting tables to another program.\n\nFlowCV includes 30 native cytometry plot types across 6 families, covering single-cell embeddings, marker expression, population abundance, differential statistics, and gating or SOM trees.",
      "Instead of formatting panels individually, we can group them in a Compare Group so axes, scales, fonts and panel sizes stay synchronized.\n\nWe can also copy exact population palettes by cluster identity, or automatically permute one plot across markers, tissues or patients.",
      "Every parameter stays editable, including arcsinh or logicle scales, thresholds, point sizes and reusable per-sample PDF templates.\n\nFigures export directly as SVG, PDF, editable PowerPoint, GraphPad Prism or interactive 3D HTML while remaining linked to the underlying results."
    ],
    "es": [
      "En Figure Studio, los gráficos de publicación se construyen directo desde los resultados guardados sin exportar tablas a otro programa.\n\nFlowCV incluye 30 tipos de gráficos nativos en 6 familias, cubriendo embeddings celulares, expresión de marcadores, abundancia, estadística diferencial y árboles de gating o SOM.",
      "En lugar de formatear cada panel por separado, podemos agruparlos en un Compare Group para sincronizar ejes, escalas, fuentes y tamaños.\n\nTambién podemos copiar paletas exactas por identidad de población, o permutar automáticamente un gráfico por marcador, tejido o paciente.",
      "Cada parámetro sigue editable, incluidas las escalas arcsinh o logicle, los umbrales, el tamaño de punto y las plantillas reutilizables con reportes PDF por muestra.\n\nLas figuras se exportan directo a SVG, PDF, PowerPoint editable, GraphPad Prism o 3D HTML interactivo manteniendo el vínculo con los resultados."
    ],
    "cues": {
      "en": [{}, {}, {}],
      "es": [{}, {}, {}]
    }
  },
  "s-rccsteps": {
    "summary": {
      "en": "Backup slide R1: joint 17-marker analysis across all 138,024 CD4 and CD8 T cells quantifies paired blood-to-tumor shifts across 10 annotated populations.",
      "es": "Respaldo R1: análisis conjunto de 17 marcadores en las 138.024 células T CD4 y CD8 cuantificando cambios pareados sangre-tumor en 10 poblaciones."
    },
    "en": [
      "When we analyze all 138,024 CD4 and CD8 T cells and 12 samples together, the workflow connects four complementary views.\n\nFirst, transformed marker distributions show shifts by tissue, such as CD69 rising from 5% in blood to 62% in tumor. Second, UMAP and FlowSOM summarize all 17 markers simultaneously.",
      "Third, biological annotation is based directly on this median expression heatmap across 10 defining markers, resolving 5 CD8 subsets and 5 CD4 subsets including CD8 effector, resident exhausted CD8 and CD4 regulatory T cells.",
      "Fourth, we display the paired blood and tumor medians for all 6 patients next to each cluster.\n\nResident exhausted CD8 T cells increase from less than 1% in blood to 33% in tumor, circulating CD8 effector cells drop from 32% to 5%, CD4 Tregs double from 4% to 8%, and tumor-resident CD4 cells reach 17%."
    ],
    "es": [
      "Cuando analizamos juntas las 138.024 células T CD4 y CD8 en las 12 muestras, el flujo conecta cuatro vistas complementarias.\n\nPrimero, las distribuciones transformadas muestran cambios por tejido, como CD69 subiendo de 5% en sangre a 62% en tumor. Segundo, UMAP y FlowSOM resumen los 17 marcadores en simultáneo.",
      "Tercero, la anotación biológica se apoya directo en este heatmap de expresión mediana en 10 marcadores definitorios, resolviendo 5 subtipos CD8 y 5 CD4, incluidas CD8 efectoras, CD8 residentes agotadas y Treg CD4.",
      "Cuarto, mostramos las medianas pareadas de sangre y tumor de los 6 pacientes junto a cada población.\n\nLas CD8 residentes agotadas pasan de menos de 1% en sangre a 33% en tumor, las CD8 efectoras circulantes bajan de 32% a 5%, las Treg CD4 se duplican de 4% a 8% y las CD4 residentes llegan a 17%."
    ],
    "cues": {
      "en": [{}, {}, {}],
      "es": [{}, {}, {}]
    }
  },
  "s-figure": {
    "summary": {
      "en": "In Figure Studio Grid mode, three linked CD8 panels (A, B, C) are composed directly from workflow plots; the Figure assistant styles 21+ plots via diff review without modifying data.",
      "es": "En el modo Grid de Figure Studio, tres paneles vinculados de CD8 (A, B, C) se arman directo con los gráficos del workflow; el Figure assistant formatea 21+ gráficos con revisión previa sin modificar datos."
    },
    "en": [
      "In Figure Studio, Grid mode lets us compose a publication figure directly from the plots already generated in the workflow. Here we assemble this 3-panel CD8 figure across all 12 samples.\n\nPanel A shows UMAP projections and CD8 composition by patient. Panel B summarizes median marker expression across each annotated subset. Panel C combines the blood and tumor UMAPs with pooled tissue composition under one shared legend.",
      "This prepared demonstration of the Figure assistant shows visual edits using natural language. Every change must be reviewed in a table before applying it.\n\nHere we hide axis values in Panel C, switch Panel B to the Magma color scale, simplify colorbar limits, and format all 21 pairwise CD8 plots in a single request.",
      "These edits only change visual appearance. No cells, medians or counts are modified, and the figure exports directly as PNG, SVG or PDF."
    ],
    "es": [
      "En Figure Studio, el modo Grid nos permite armar la figura del paper directamente con los mismos gráficos generados en el workflow. Aquí ensamblamos esta figura de 3 paneles de CD8 en las 12 muestras.\n\nEl panel A muestra las proyecciones UMAP y la composición CD8 por paciente. El panel B resume la expresión mediana por marcador en cada subtipo anotado. El panel C combina los UMAP de sangre y tumor con la composición tisular bajo una sola leyenda.",
      "Esta demostración del Figure assistant muestra ediciones visuales en lenguaje natural. Cada cambio debe revisarse en una tabla antes de aplicarlo.\n\nAquí ocultamos los valores de eje en el panel C, cambiamos el panel B a la escala Magma, simplificamos la barra de color y formateamos los 21 gráficos de pares CD8 en una sola solicitud.",
      "Estas ediciones solo cambian la apariencia visual. No se modifica ninguna célula, mediana ni conteo, y la figura se exporta directo en PNG, SVG o PDF."
    ],
    "cues": {
      "en": [{}, {}, {}],
      "es": [{}, {}, {}]
    }
  },
  "s-rccres": {
    "summary": {
      "en": "A rotating 3D UMAP colored by Slingshot pseudotime orders CD8 profiles from CCR7+ TCF-1+ naive cells toward TIM-3+ CD39+ Ki-67+ tumor-resident exhausted states.",
      "es": "Un UMAP 3D giratorio con pseudotiempo de Slingshot ordena perfiles CD8 desde vírgenes CCR7+ TCF-1+ hacia estados residentes agotados TIM-3+ CD39+ Ki-67+ en tumor."
    },
    "en": [
      "Using Slingshot inside FlowCV, we also infer a 3D phenotypic trajectory across the CD8 T-cell compartment.\n\nIt orders profiles from CCR7+ and TCF-1+ naive and progenitor cells, toward PD-1+ and CD69+ activation and tissue residence, and finally TIM-3+, CD39+ and Ki-67+ exhausted proliferating cells enriched in the tumor.\n\nOf course, pseudotime orders phenotypic similarity from a single time point and does not prove temporal cell fate, but in 3D it provides a clear, reproducible hypothesis of CD8 organization."
    ],
    "es": [
      "Usando Slingshot dentro de FlowCV, también inferimos una trayectoria fenotípica en 3D sobre el compartimento de células T CD8.\n\nOrdena los perfiles desde células vírgenes y progenitoras CCR7+ y TCF-1+, hacia activación y residencia tisular con PD-1+ y CD69+, y finalmente células agotadas proliferativas TIM-3+, CD39+ y Ki-67+ enriquecidas en el tumor.\n\nPor supuesto, el pseudotiempo ordena similitud fenotípica desde un solo punto temporal y no demuestra destino celular, pero en 3D ofrece una hipótesis clara y reproducible de organización CD8."
    ],
    "cues": {
      "en": [{}],
      "es": [{}]
    }
  },
  "s-ctend": {
    "summary": {
      "en": "One interactive browser 3D explorer covers all 68,936 clustered CD8 T cells across phenotype, tissue origin, Slingshot trajectories and individual markers.",
      "es": "Un explorador 3D interactivo en el navegador reúne las 68.936 células T CD8 por fenotipo, tejido, trayectorias Slingshot y marcadores individuales."
    },
    "en": [
      "We close the renal carcinoma study with this interactive 3D map showing all 68,936 clustered CD8 T cells annotated from their marker profiles.\n\nWe are not limited to a single static view. We can inspect the exact same cells colored by annotated phenotype, tissue of origin, inferred pseudotime with Slingshot trajectories overlaid, or any individual marker.\n\nEverything we just saw runs directly in the browser and exports as a standalone interactive HTML file for collaborators or reviewers."
    ],
    "es": [
      "Cerramos el estudio de carcinoma renal con este mapa 3D interactivo que muestra las 68.936 células T CD8 agrupadas y anotadas según sus perfiles de marcadores.\n\nNo dependemos de una sola vista estática. Podemos inspeccionar exactamente las mismas células coloreadas por fenotipo anotado, tejido de origen, pseudotiempo con las trayectorias de Slingshot superpuestas o cualquier marcador individual.\n\nTodo lo que acabamos de ver corre directamente en el navegador y se exporta como un archivo HTML interactivo independiente para colaboradores o revisores."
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
      "Across the platform, six live capabilities in FlowCV are not available together in other commercial or open-source cytometry tools.\n\nFirst, a native MCP server connects ChatGPT, Claude or lab agents via 16 OAuth tools with mandatory human review. Second, our natural-language and voice Figure Assistant applies batch edits across 20+ panels through a diff table.\n\nThird, live synced dual-screen studios keep the workflow on Screen 1 while gating, unmixing or reviewing SOM trees on Screen 2.",
      "Fourth, Figure Studio exports interactive 3D HTML for reviewers, orbit MP4 videos, editable PowerPoint slides and native GraphPad Prism files. Fifth, hash-verified lineage blocks stale outputs whenever an upstream parameter changes and packs data, workflow and results into one portable .fcv file.\n\nSixth, the parallel open engine imports FlowJo .wsp workspaces and compares multiple unmixing, batch, embedding, clustering and trajectory methods without duplicating FCS files. All six capabilities are live in production today."
    ],
    "es": [
      "En toda la plataforma, seis capacidades operativas de FlowCV no están disponibles juntas en otras herramientas comerciales o abiertas de citometría.\n\nPrimero, un servidor MCP nativo conecta ChatGPT, Claude o agentes de laboratorio mediante 16 herramientas OAuth bajo revisión humana obligatoria. Segundo, nuestro Figure Assistant por texto y voz aplica ediciones en bloque en más de 20 paneles revisando una tabla de cambios.\n\nTercero, los estudios en doble pantalla sincronizados mantienen el flujo en la Pantalla 1 mientras se hace gating, unmixing o revisión SOM en la Pantalla 2.",
      "Cuarto, Figure Studio exporta HTML 3D interactivo para revisores, videos orbitales MP4, diapositivas editables en PowerPoint y archivos nativos de GraphPad Prism. Quinto, el linaje verificado por hash bloquea salidas obsoletas cuando cambia un parámetro previo y empaqueta datos, flujo y resultados en un archivo portable .fcv.\n\nSexto, el motor paralelo abierto importa workspaces .wsp de FlowJo y compara múltiples métodos de unmixing, batch, embedding, clustering y trayectorias sin duplicar archivos FCS. Estas seis capacidades ya están en producción hoy."
    ],
    "cues": {
      "en": [{}, {}],
      "es": [{}, {}]
    }
  },
  "s-access": {
    "summary": {
      "en": "FlowCV is free for academia on the web (137 Chilean institutions within 3,024 across 21 countries), self-hostable via Docker, and in development as an offline Windows 11 installer.",
      "es": "FlowCV es gratuito para la academia en la web (137 instituciones chilenas dentro de 3.024 en 21 países), autohospedable con Docker y en desarrollo como instalador offline para Windows 11."
    },
    "en": [
      "FlowCV is free for academia. This link and QR code open the web platform hosted by Fundación Ciencia & Vida.\n\nA verified academic email gives you a free Analyst account for research and teaching. Currently, 137 Chilean institutions are enabled within 3,024 institutions across 21 countries.",
      "Core facilities and labs needing local control over data can deploy FlowCV on their own server using Docker, so files stay inside their institution.",
      "For offline desktop work, a standalone Windows 11 installer including Python, R and the local database is in development.\n\nAcross all three options, FlowCV stays free for academic research and teaching."
    ],
    "es": [
      "FlowCV es gratuito para la academia. Este enlace y código QR abren la plataforma web alojada en Fundación Ciencia & Vida.\n\nUn correo académico verificado entrega una cuenta gratuita de analista para investigación y docencia. Actualmente hay 137 instituciones chilenas habilitadas dentro de 3.024 instituciones en 21 países.",
      "Las unidades de citometría y laboratorios que necesiten control local sobre sus datos pueden instalar FlowCV en su propio servidor con Docker, manteniendo los archivos dentro de su institución.",
      "Para trabajo de escritorio sin conexión, está en desarrollo un instalador independiente para Windows 11 que incluye Python, R y la base de datos local.\n\nEn las tres modalidades, FlowCV permanece gratuito para investigación y docencia."
    ],
    "cues": {
      "en": [{}, {}, {}],
      "es": [{}, {}, {}]
    }
  },
  "s-concl": {
    "summary": {
      "en": "Four main points summarize FlowCV: integrated open workflow, dependency tracking against stale results, preserved analytical context, and free institutional access.",
      "es": "Cuatro puntos resumen FlowCV: flujo abierto integrado, control de dependencias contra salidas obsoletas, contexto analítico preservado y acceso institucional gratuito."
    },
    "en": [
      "Four main points summarize what FlowCV offers for high-dimensional flow cytometry.\n\nFirst, it integrates spectral unmixing, hierarchical gating, multidimensional clustering and publication figures in one open graphical workflow. Second, it records every method, parameter and dependency, blocking reuse of outdated results.\n\nThird, it preserves the full analytical context when sharing workspaces or exporting figures. Fourth, it provides free institutional access for research and teaching.",
      "Our immediate priorities focus on three areas: hands-on training courses for research and teaching labs, direct feedback from the immunology community, and new analytical features shaped by scientists' daily workflows.\n\nTaken together, FlowCV keeps raw data, analytical decisions and final figures connected in one open platform."
    ],
    "es": [
      "Cuatro puntos principales resumen lo que ofrece FlowCV para la citometría de flujo de alta dimensión.\n\nPrimero, integra unmixing espectral, gating jerárquico, clustering multidimensional y figuras de publicación en un solo flujo gráfico abierto. Segundo, registra cada método, parámetro y dependencia, bloqueando la reutilización de resultados obsoletos.\n\nTercero, preserva el contexto analítico completo al compartir workspaces o exportar figuras. Cuarto, ofrece acceso institucional gratuito para investigación y docencia.",
      "Nuestras prioridades inmediatas se enfocan en tres áreas: cursos prácticos para laboratorios de investigación y docencia, retroalimentación directa de la comunidad inmunológica y nuevas funciones guiadas por el trabajo diario de los científicos.\n\nEn conjunto, FlowCV mantiene conectados los datos crudos, las decisiones analíticas y las figuras finales en una sola plataforma abierta."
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
      "First, I want to thank the patients of Hospital Barros Luco Trudeau, whose donation made this study possible.\n\nI am grateful to our Immunoncology Laboratory team at Centro Ciencia & Vida and Universidad San Sebastián, especially Catalina Bustamante for the renal study and Alvaro Lladser for leading the group.\n\nThanks also to the Immunology Laboratory at Universidad de Chile for access to the Aurora cytometer, and to ANID Basal, FONDECYT and FONDEQUIP for funding.\n\nThank you very much. I will be happy to take your questions."
    ],
    "es": [
      "Primero, quiero agradecer a las y los pacientes del Hospital Barros Luco Trudeau, cuya donación hizo posible este estudio.\n\nAgradezco a nuestro equipo del Laboratorio de Inmunooncología en Centro Ciencia & Vida y la Universidad San Sebastián, especialmente a Catalina Bustamante por el estudio renal y a Álvaro Lladser por dirigir el grupo.\n\nGracias también al Laboratorio de Inmunología de la Universidad de Chile por el acceso al citómetro Aurora, y a ANID Basal, FONDECYT y FONDEQUIP por el financiamiento.\n\nMuchas gracias. Con gusto respondo sus preguntas."
    ],
    "cues": {
      "en": [{}],
      "es": [{}]
    }
  }
};
