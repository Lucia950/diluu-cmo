# Amazon: dónde hay hueco, qué títulos hacer y qué cambiar en los libros de Pepe

Fecha: 3 dic 2026 (≈ 17:00 Bali) · Pregunta de Lucia: dónde hay hueco en Amazon para libros o cuadernillos de español,
francés y portugués, qué títulos y palabras clave usar, y cómo mejorar los libros actuales para una segunda edición.
Amplía `docs/analisis/libros-amazon-2026-11-24.md` y `docs/planes/kdp-fichas-pepe-propuesta-2026-11.md`.
**Actualizado a las ≈ 18:15 Bali con las respuestas de Lucia, lo hecho en KDP y tres correcciones** (sección 5). Lista de
títulos de 2027 en Notion: https://app.notion.com/p/42bba622eef18114b4cffbdafa9d2fff

## Veredicto

1. **El hueco más claro está en francés y en Canadá** (Lucia, 3 dic: Canadá sí es mercado de Diluu; 26 familias pagan en CAD). Los cuadernos para familias de
   inmersión en francés («French immersion», de kínder a 3.º) son lo único que he visto donde títulos publicados hace
   cuatro u ocho semanas, sin una sola valoración, ya están entre los 12.000–40.000 libros más vendidos de la tienda. En
   Reino Unido el francés para niños es de Collins, CGP y DK a 4–7 €: ahí no hay sitio.
2. **En español el hueco sigue siendo el del 24 nov, y hoy está mejor medido:** leer y escribir en español para niños que lo
   hablan en casa. Lo ocupan independientes; un libro publicado en 2026 con 4 valoraciones vende ≈ 2 copias al día. Se
   añaden dos estantes sin competencia: comprensión lectora por grado y cuentos cortos bilingües.
3. **En portugués no hay casi nadie, pero tampoco hay casi demanda.** El cuaderno que más vende hace ≈ 1 copia al día.
   Sirve como material de captación del lanzamiento de enero, no como ingreso.
4. **De los libros actuales, las palabras clave no son el problema principal.** Las del 24 nov siguen en borrador sin
   publicar; las categorías son de adultos; dos descripciones tienen 300–450 caracteres de 4.000; y el título, que es
   lo que más pesa en la búsqueda, no se puede cambiar sin una edición nueva. Una segunda edición tiene sentido para dos
   de los cuatro.
5. **Tamaño:** aunque salgan bien, doce títulos a ≈ 1 copia al día son ≈ £11k al año. No cambia el veredicto del 24 nov
   (no es una línea de ingresos), pero sí dice por dónde empezar.

## Cómo se ha medido (y qué no se sabe)

- **Demanda:** sugerencias del buscador de Amazon (lo que la gente escribe de verdad) para 280 términos en siete tiendas
  (EE. UU., Reino Unido, Canadá, Australia, Francia, España, Brasil). `scripts/amazon-sugerencias.cjs`, resultado en
  `data/amazon-sugerencias-2026-12-03.json`. Dan orden, no volumen: **no tengo volúmenes de búsqueda**.
- **Competencia:** primera página de 71 búsquedas (38 en Amazon.com, 21 en .co.uk, 12 en .ca), sin patrocinados, leída con
  Chrome; y ficha pública de 377 libros (318 con posición en ventas; editorial, fecha, páginas) con `scripts/amazon-fichas.py`.
  Todo en `data/amazon-estantes-*-2026-12-03.txt` y `data/amazon-estantes-fichas-2026-12-03.csv`.
- **Copias al día:** estimación a partir de la posición en ventas de Amazon.com con la misma curva del 24 nov (posición
  10.000 ≈ 13 al día; 100.000 ≈ 1). Orden de magnitud, no dato. **Para Canadá y Reino Unido no tengo curva**: doy la
  posición, y a igual posición esas tiendas venden menos que la de EE. UU.
- Las posiciones son de un día (3 dic), en plena campaña de regalos de Navidad: los cuadernos escolares pueden estar algo
  por debajo de su media y los cuentos algo por encima.
- No he leído los interiores de los libros de Pepe (los originales están en Drive, carpeta «Cuentos de Pepe»).

## 1. Dónde hay hueco

Criterio: hay hueco si la gente lo busca (sugerencias con edad o curso), si los que mandan tienen pocas valoraciones y
si un libro reciente e independiente ya vende. Que no haya competencia no basta: hay estantes vacíos porque nadie compra.

| # | Estante | Tienda | Qué busca la gente (sugerencias) | Quién manda y cuánto vende | Lectura |
| --- | --- | --- | --- | --- | --- |
| 1 | Cuadernos para inmersión en francés, kínder a 3.º | Canadá | «french immersion» → grade 1, grade 2, grade 4, grade 6, at home grades 1-3, workbook grade 1, kindergarten; «french workbook» → grade 1, 7, 4, 2, 6, 3 | Popular Book Company y Collins (posición 2.700–7.700, 240–1.600 valoraciones). **Nueve títulos independientes publicados entre sep y nov 2026, todos con 0 valoraciones: tres ya están en 12.497, 26.340 y 40.453** | **Hueco abierto y gente entrando ahora.** Canadá es mercado de Diluu (corregido por Lucia el 3 dic) |
| 2 | Leer y escribir en español (niños que lo hablan en casa, 4–7 años) | EE. UU. | «aprender a leer en español», «libros para aprender a leer y escribir en español», «silabario en español para niños», «caligrafia para niños 4 a 5», «aprender a escribir 4 años» | Independientes. Los cinco primeros venden 0,8–2,3 al día con 4–346 valoraciones; uno de 2026 con 4 valoraciones, 2,3 al día. Nacho (Susaeta), 6 al día | **Hueco confirmado** (es la prueba ya aprobada) |
| 3 | Caligrafía en español, 6–12 años | EE. UU. | «caligrafia para niños», «…de 10 años», «…de 6 años», «cuaderno de caligrafia para niños», «letra cursiva para niños» | Independientes de 2022–2024: 2,9, 1,9 y 1,5 al día (299, 724 y 208 valoraciones) | Hueco medio: hay ventas y los líderes ya tienen valoraciones |
| 4 | Comprensión lectora en español por grado | EE. UU. | «spanish reading comprehension workbook», «…3rd grade», «…4th grade»; «comprension lectora 4 primaria», «5 primaria», «tercer grado», «2 grado», «1 grado» | Nadie pasa de 24 valoraciones. El primero (feb 2026, con audio) vende ≈ 1,1 al día; el resto 0,1–0,7 | **Sin competencia y poca venta por título:** solo compensa como serie corta |
| 5 | Cuentos cortos bilingües español–inglés, 3–10 años | EE. UU. | «spanish english bilingual short stories for kids», «5-minute spanish-english bilingual short stories for kids», «bilingual books for kids 3-5», «6-8» | Independientes de 2025–2026 con 8–93 valoraciones a ≈ 1,2 al día; uno de nov 2025 llegó a 3,7 | **Hueco, y es donde encaja Pepe** (segunda edición, sección 3) |
| 6 | Portugués para niños (primeras palabras y cuaderno) | EE. UU. y Reino Unido | «portuguese for kids», «brazilian portuguese books for kids», «european portuguese for kids», «portuguese workbook for kids», «livros em portugues para crianças» | Sin editorial grande. Cuaderno líder 0,9 al día (22 valoraciones); primeras palabras 2,5 (230). Un título de portugués europeo del 28 oct 2026, con 1 valoración, está en 19.637 (EE. UU.), 25.080 (Reino Unido) y 2.060 (Canadá) | Estante vacío y pequeño. El título nuevo sugiere demanda sin atender de portugués europeo, pero lleva cinco semanas: puede ser el empujón del lanzamiento |
| 7 | Leer en francés para hijos de franceses fuera de Francia | Canadá, Reino Unido | «apprendre a lire» → 4 ans, 5 ans, 6 ans, 7 ans; «cahier d ecriture enfant francais» | Independientes franceses ya asentados (586–1.191 valoraciones, posición 3.200–12.400 en Canadá) y Hachette (Sami et Julie) en Reino Unido | Hay demanda, pero llegamos tarde: segunda fila |

**Donde no hay hueco** (para no perder tiempo):

- **Español como segunda lengua** («spanish workbook for kids»): Modern Kid Press 16,5 al día, Thinking Kids 8–10, Carson
  Dellosa; 1.400–3.800 valoraciones. Ya se descartó el 24 nov y los datos lo confirman.
- **Español y francés en Reino Unido:** Collins, CGP, DK y Usborne a 4–9 €, posición 10.000–25.000. Un cuaderno
  independiente a 9–12 € no compite.
- **Sílabas trabadas, libros decodificables, «sight words» en español, caligrafía bilingüe:** nadie compra (posiciones de
  1 a 5 millones, o 0,4–0,8 al día el mejor).
- **«Heritage speakers» / «no sabo kids»:** la gente sí lo busca («no sabo kids books», «no sabo books»), pero como
  juegos y camisetas; los dos cuadernos «Spanish for No Sabo Kids» de sep–oct 2026 están en 1,3 y 2,1 millones. La palabra
  sirve como palabra clave, no como título.
- **Alfabetización en portugués** («cartilha», «aprender a ler em portugues»): se busca, pero solo venden las cartillas
  brasileñas de siempre (5.014 valoraciones); los independientes están en 1,9–2,2 millones.
- **Caligrafía en francés:** todo por debajo de 60 valoraciones y casi sin ventas en Reino Unido (240.000–840.000).

## 2. Títulos y palabras clave

Reglas que respetan: título y subtítulo juntos ≤ 200 caracteres; siete palabras clave de ≤ 50 caracteres; frases tal como
salen en el buscador; sin marcas ajenas ni reclamos; lo que promete el subtítulo (audio, número de lecturas) tiene que
estar en el libro. Formato común salvo que se diga otra cosa: blanco y negro, 21,6 × 28 cm, 100–130 páginas, $11,99–13,99,
página «Para familias» con QR y código de prueba de Diluu. El audio (QR a grabaciones de las profes) es la ventaja que
ningún independiente puede copiar barato; el único cuaderno de comprensión que vende lo lleva.

### Orden propuesto

| Orden | Títulos | Por qué | Estado |
| --- | --- | --- | --- |
| 1.º | E1 y E2 (leer y escribir en español) | Hueco confirmado, encaja con el alumno de Diluu | **Ya aprobado** (prueba de cuadernos, feb–abr 2027, tope £1.200, puerta 31 jul) |
| 2.º | E5 y E6 (segunda edición de Pepe) | Contenido ya hecho; solo maquetar y volver a publicar | Necesita OK |
| 3.º | F1 y F2 (inmersión en francés, Canadá) | El estante con más señal de demanda sin atender; la ventana se cierra | Necesita OK a la ficha (Canadá sí es mercado de Diluu: Lucia, 3 dic) |
| 4.º | P1 y P2 (portugués) | Material de captación para el lanzamiento de enero | Depende de la variante (Portugal / Brasil), aún sin decidir |
| 5.º | E3 y E4 (comprensión lectora), F3, F4 | Solo si los primeros cruzan su puerta | En reserva |

### Español

**E1 · Aprendo a leer en español** (4–6 años; prueba aprobada, cuaderno 1)
- Subtítulo: `Libro para aprender a leer paso a paso para niños de 4 a 6 años: vocales, sílabas y primeras palabras, con audio de profesoras nativas`
- Palabras clave:
  1. `silabario en español para niños kinder`
  2. `lectoescritura preescolar primer grado`
  3. `learn to read in spanish for kids ages 4-6`
  4. `spanish reading workbook kindergarten bilingual`
  5. `libros para aprender a leer y escribir kinder`
  6. `cuaderno de actividades lectura inicial fonética`
  7. `homeschool spanish kinder dual language heritage`
- Categorías (las del título de 2026 que mejor vende): Reading & Phonics Teaching Materials · Children's Handwriting
  Books · Libros en español (infantil).

**E2 · Escribo en español** (5–7 años; prueba aprobada, cuaderno 2)
- Subtítulo: `Cuaderno de caligrafía para niños de 5 a 7 años: trazos, letras, sílabas y primeras frases en letra de imprenta`
- Palabras clave:
  1. `caligrafia para niños 4 a 5 6 años`
  2. `cuaderno de escritura para niños kinder`
  3. `aprender a escribir letras y numeros`
  4. `spanish handwriting practice book for kids`
  5. `spanish tracing book for kids ages 3-5 4-6`
  6. `libro de trazar letras preescolar primer grado`
  7. `spanish writing workbook kindergarten 1st grade`
- Categorías: Children's Handwriting Books · Early Childhood Education Materials · Libros en español (infantil).

**E3 · Comprensión lectora en español: primer y segundo grado** (6–8 años; en reserva)
- Subtítulo: `80 lecturas cortas con preguntas para niños bilingües | Spanish Reading Comprehension Workbook for Kids, Grades 1-2, with Audio`
- Palabras clave:
  1. `comprension lectora 1 primaria 2 primaria`
  2. `libros de lectura para niños de 1 grado`
  3. `lectura comprensiva para niños lecturas cortas`
  4. `spanish reading books for 1st graders 2nd grade`
  5. `dual language immersion spanish workbook`
  6. `libro de español primer grado segundo grado`
  7. `spanish for kids ages 6-8 heritage speakers`
- Categorías: Reading Skills Reference · Children's Spanish Books · Education Workbooks (las del único que vende).

**E4 · Comprensión lectora en español: tercer y cuarto grado** (8–10 años; en reserva)
- Subtítulo: `80 lecturas con preguntas, vocabulario y escritura para niños bilingües | Spanish Reading Comprehension Workbook, Grades 3-4, with Audio`
- Palabras clave:
  1. `comprension lectora 3 primaria 4 primaria`
  2. `comprension lectora tercer grado cuarto grado`
  3. `libros de lectura para 3 grado en español`
  4. `spanish reading comprehension 3rd grade 4th grade`
  5. `spanish workbook for kids ages 8-12 bilingual`
  6. `lectura comprensiva para niños de 9 años`
  7. `dual language immersion spanish workbook`

**E5 · Spanish-English Bilingual Short Stories for Kids Ages 3-6** (segunda edición de *El Mundo Mágico de Pepe* bilingüe)
- Subtítulo: `Pepe the Parrot's Magic World: Easy Side-by-Side Stories with Activities, Vocabulary and Songs | Cuentos bilingües para niños`
- Palabras clave:
  1. `bilingual books for kids 3-5 5-7 english spanish`
  2. `5 minute stories for kids in spanish`
  3. `libros bilingues para niños de 3-5 años`
  4. `cuentos cortos para niños en español ingles`
  5. `learning spanish for kids ages 4-8 story book`
  6. `bilingual preschool books spanish english`
  7. `spanish for toddlers read aloud bedtime`
- Categorías: Children's Spanish Books · Children's Short Story Collections · Children's Activity Books.

**E6 · Pepe Celebrates Day of the Dead / Pepe celebra el Día de Muertos** (segunda edición, ahora bilingüe)
- Subtítulo: `A Bilingual Day of the Dead Book for Kids Ages 3-7 in English and Spanish, with Activities | Libro del Día de los Muertos para niños`
- Palabras clave:
  1. `dia de los muertos libro para niños`
  2. `dia de muertos libro en español ofrenda`
  3. `day of the dead activity book for kids`
  4. `mexican traditions culture picture book kids`
  5. `hispanic heritage month books for kids`
  6. `bilingual books for kids 3-5 spanish english`
  7. `cuentos en español para niños de 3-5 años`
- Categorías: Children's Mexico Books · Children's Customs & Traditions Books · Children's Spanish Books.
- Tiene que estar a la venta antes del 31 ago 2027 para llegar a la temporada (15 sep–2 nov).

### Francés

**F1 · French Immersion Grade 1 Workbook: Read, Write and Speak** (6–7 años; tienda principal Amazon.ca)
- Subtítulo: `At-Home French Practice for Kids Ages 6-7: Sounds, Mots Fréquents, First Sentences and Reading, with Audio by Native French Teachers`
- Palabras clave:
  1. `grade 1 french immersion workbook canada`
  2. `french sight words mots frequents`
  3. `french phonics for kids les sons`
  4. `learn to read french books for kids 4-6`
  5. `french reading comprehension grade 1 grade 2`
  6. `apprendre a lire 6 ans 1ere annee`
  7. `core french fsl homeschool workbook kids`
- No poner «Canadian curriculum» si no se ha contrastado con el currículo de una provincia.

**F2 · French Immersion Kindergarten Workbook: Letters, Sounds and First Words** (4–6 años)
- Subtítulo: `At-Home French Practice for Kids Ages 4-6 with Tracing, Mots Fréquents and Audio by Native French Teachers`
- Palabras clave:
  1. `kindergarten french workbook canada`
  2. `french immersion kindergarten sight words`
  3. `french alphabet tracing book for kids`
  4. `learn french for kids ages 4-6 beginners`
  5. `apprendre a lire 4 ans 5 ans maternelle`
  6. `french phonics for kids les sons`
  7. `bilingual french english activity book kids`

**F3 · French Immersion Grade 2 Workbook: Reading, Writing and Grammar** (7–8 años; en reserva)
- Subtítulo: `At-Home French Practice for Kids Ages 7-8: Readings with Questions, Mots Fréquents and First Grammar, with Audio by Native Teachers`
- Palabras clave:
  1. `grade 2 french immersion workbook canada`
  2. `french reading comprehension grade 2 grade 3`
  3. `french immersion at home grades 1-3`
  4. `french grammar for kids workbook`
  5. `french sight words mots frequents`
  6. `french books for kids 7-9 learning`
  7. `core french fsl homeschool workbook kids`

**F4 · J'apprends à lire en français** (5–7 años, hijos de franceses fuera de Francia; en reserva)
- Subtítulo: `Méthode syllabique pas à pas pour les enfants bilingues de 5 à 7 ans : sons, syllabes et premiers mots, avec audio`
- Palabras clave:
  1. `apprendre a lire 5 ans 6 ans cp`
  2. `methode de lecture syllabique grande section`
  3. `cahier d ecriture enfant francais`
  4. `livre francais enfant 5 ans bilingue`
  5. `french reading books for kids native speakers`
  6. `learn to read french books for kids`
  7. `homeschool french kindergarten first grade`

### Portugués

**P1 · Portuguese Workbook for Kids Ages 4-8 (European Portuguese)**
- Subtítulo: `Read, Write and Say First Words and Phrases from Portugal, with Tracing, Activities and Audio by Native Teachers | Português para crianças`
- Palabras clave:
  1. `learn portuguese for kids from portugal`
  2. `european portuguese children's books bilingual`
  3. `portuguese handwriting tracing book for kids`
  4. `livros em portugues para crianças portugal`
  5. `portuguese english bilingual activity book kids`
  6. `my first portuguese words alphabet numbers`
  7. `livro de atividades em português infantil`

**P2 · Portuguese Workbook for Kids Ages 4-8 (Brazilian Portuguese)**
- Subtítulo: `Read, Write and Say First Words and Phrases from Brazil, with Tracing, Activities and Audio by Native Teachers | Português para crianças`
- Palabras clave:
  1. `learn brazilian portuguese for kids`
  2. `brazilian portuguese books for kids bilingual`
  3. `livro infantil portugues brasil`
  4. `livros em portugues do brasil infantil`
  5. `alfabetização em português cartilha`
  6. `brazilian portuguese alphabet tracing kids`
  7. `portuguese english bilingual activity book kids`

P1 y P2 son el mismo cuaderno adaptado (vocabulario, ortografía y audio). Si Diluu lanza una sola variante en enero, se
hace solo esa.

## 3. Los libros de Pepe: qué cambiar y qué reeditar

### Cómo están hoy (3 dic 2026)

| Libro | ASIN | Posición en Amazon.com (24 nov → 3 dic) | Valoraciones (EE. UU. / Reino Unido) | Precio | Páginas |
| --- | --- | --- | --- | --- | --- |
| Learn Spanish with Pepe | 1838076905 | 3.701.366 → 3.816.141 | 19 / 20 | $14,90 | 42 |
| El Mundo Mágico de Pepe (bilingüe) | 1838076921 | 8.559.095 → 8.688.916 | 7 / 6 | £14,24 | 111 |
| El Mundo Mágico de Pepe (español) | 1838076913 | 8.021.104 → 8.138.920 | 0 / 4 | £16,25 | 111 |
| Pepe celebra Día de Muertos | 183807693X | 9.288.809 → 9.423.193 | 0 / 0 | £9,90 | 25 |

Regalías de diciembre hasta hoy: £4,43 (Reino Unido), 0 en el resto (KDP, sesión de Lucia).

Lo que encuentro, de más a menos importante:

1. **Los cuatro están «Live with unpublished changes»:** las palabras clave y la edad de lectura del 24 nov siguen en
   borrador. Llevan nueve días sin efecto. Publicarlas es lo primero y lo hace Lucia desde KDP.
2. **Las categorías siguen siendo las de adultos** («Education Theory», «Fantasy for Children», «Hispanic American
   Literature & Fiction»). Para estar entre los 100 primeros de «Children's Spanish Books» hoy basta con la posición
   ≈ 93.000 (≈ 1 copia al día): es un escaparate alcanzable y ahora mismo no estamos dentro.
3. **El título no ayuda y no se puede cambiar.** Amazon da más peso al título y al subtítulo que a las siete casillas.
   Los padres escriben «bilingual books for kids 3-5», «spanish english bilingual short stories for kids» o «dia de los
   muertos libro para niños»; nuestros títulos dicen «Easy Stories in English and Spanish for 2-6 Year Olds» y «Un
   bonito cuento sobre Día de Muertos». Cambiarlo exige edición nueva (ISBN y ficha nuevos).
4. **Descripciones cortas y sin las frases de búsqueda:** 306 caracteres la de *El Mundo Mágico* en español y 457 la de
   *Día de Muertos*, de 4.000 posibles. Las dos en inglés (1.256 y 1.470) hablan de «HeySpanish songs» y de «nursery»,
   y no dicen «bilingual book», «ages 3-5» ni «read aloud».
5. **El libro en papel y el de Kindle de *El Mundo Mágico* no están unidos** (dos versiones): en KDP aparecen como
   títulos distintos porque el nombre de la autora no coincide («Miss Laura Nuñez Fernandez» en papel, «Laura Nuñez
   Fernandez» en Kindle; igual con «Miss Lucia Marin Fabian»). ~~Resultado: dos fichas por libro y las valoraciones
   repartidas.~~ **Corrección (3 dic, 18:00 Bali): esto solo era cierto en la estantería de KDP.** En Amazon.com y
   Amazon.co.uk las fichas de papel y Kindle de los dos títulos ya están unidas (mismo selector de formato y mismas
   valoraciones: 7 y 7). Las valoraciones se reparten por tienda (0 en EE. UU. y 4 en Reino Unido el de español), no por
   formato.
6. **Pocas valoraciones** (19, 7, 0–4 y 0). En los estantes donde encajan, los que venden 1–3 al día tienen 8–93.
7. **Precio por página alto:** $14,90 por 42 páginas, cuando los cuentos bilingües nuevos dan 100–118 páginas por
   $9,99–15,99.
8. **Marca:** HeySpanish Publishing, sin rastro de Diluu.

### Palabras clave afinadas con las sugerencias de hoy

Las del 24 nov iban bien encaminadas. Cambio las que no tenían búsqueda detrás («heritage spanish bilingual family read
aloud», «parrot picture book first day of nursery») por frases que el buscador sí propone. En **negrita**, lo nuevo.

**Learn Spanish with Pepe (1838076905)**
  1. `bilingual books for kids spanish english`
  2. `spanish books for kids 3-5 1-3 toddlers`
  3. `spanish for toddlers 3-5 preschoolers`
  4. `libros bilingues para niños de 3-5 años`
  5. `cuentos en español para niños de 3-5 años`
  6. `spanish english bilingual short stories for kids` (**nueva**)
  7. `bilingual preschool books spanish english` (**nueva**)

**El Mundo Mágico de Pepe, bilingüe (1838076921)**
  1. `spanish english bilingual short stories for kids` (**nueva**)
  2. `bilingual books for kids 3-5 5-7 spanish english`
  3. `5 minute stories for kids in spanish` (**nueva**)
  4. `libros bilingues para niños de 3-5 años`
  5. `cuentos cortos para niños en español`
  6. `ratoncito perez book tooth mouse`
  7. `spanish activity book for kids preschool`

**El Mundo Mágico de Pepe, español (1838076913)**
  1. `cuentos en español para niños de 3-5 años`
  2. `cuentos cortos para niños en español`
  3. `cuentos para dormir niños 2-6 en español` (**nueva**)
  4. `libros en español para niños de 4 años 5 años`
  5. `ratoncito perez book libro cuento`
  6. `libro de actividades preescolar` (**nueva**)
  7. `spanish books for kids 3-5 native speakers`

**Pepe celebra Día de Muertos (183807693X)**
  1. `dia de los muertos libro para niños` (**nueva**: es la segunda sugerencia del buscador)
  2. `day of the dead book for kids`
  3. `dia de muertos libro en español ofrenda`
  4. `day of the dead activity book for kids` (**nueva**)
  5. `hispanic heritage month books for kids` (**nueva**)
  6. `mexican traditions culture picture book kids`
  7. `cuentos en español para niños de 4 años`

Sigue pendiente lo del 24 nov: confirmar que Ratoncito Pérez, la ofrenda y las actividades están de verdad en cada libro.
Las siete casillas de las versiones Kindle (tres libros) deberían llevar las mismas frases; no las he abierto.

### Segunda edición: cuáles sí y cómo

En KDP una edición nueva es un libro nuevo: ISBN, ficha y posición propios, y deja cambiar título, subtítulo, autora,
formato e interior. Amazon puede unir las valoraciones de la edición antigua si el contenido es en esencia el mismo, pero
hay que pedirlo a soporte y no está garantizado. Con 0–19 valoraciones se pierde poco.

| Libro | Qué hacer | Por qué |
| --- | --- | --- |
| Learn Spanish with Pepe | **No reeditar.** Publicar el borrador, cambiar categorías y descripción, y subir un interior nuevo con la página «Para familias» en la misma ficha (R1) | Es el único que vende (≈ 30 copias al año) y el que tiene 19 valoraciones |
| El Mundo Mágico (bilingüe) | **Segunda edición = E5.** Título con la búsqueda delante, color estándar en vez de prémium, página de Diluu con código | El estante «bilingual short stories for kids» vende 1,2–3,7 al día a independientes con 8–93 valoraciones; el nuestro tiene 7 y un título que nadie busca |
| Pepe celebra Día de Muertos | **Segunda edición = E6, bilingüe**, antes del 31 ago 2027 | La búsqueda existe en los dos idiomas y el libro, solo en español y con 0 valoraciones, no aparece |
| El Mundo Mágico (español) | ~~Dejarlo como está~~ **Segunda edición en color estándar a $12,99–13,99 (E7, propuesta; ver sección 5)** | El estante lo encabeza una editorial (Cottage Door Press), pero debajo hay independientes que venden 1–5 al día a $11,89–13,99; el nuestro cuesta $20,25 |

Qué lleva cada segunda edición:

- Título y subtítulo de la sección 2, y la misma autora escrita igual en papel y en Kindle.
- Interior revisado: fuera «HeySpanish» y LOROPEPE, dentro la página «Para familias» con QR y código de prueba.
- Edad de lectura y curso rellenos; tres categorías infantiles.
- Descripción larga (≈ 1.500–2.000 caracteres) con las frases de búsqueda en las dos primeras líneas.
- Contenido A+ (imágenes del interior en la ficha), que es gratis desde KDP.
- **Impresión:** el color prémium de 111 páginas cuesta $9,96 por copia y deja ≈ $2 de regalía a $19,99. KDP ofrece color
  estándar desde 72 páginas, bastante más barato: hay que sacar la cifra exacta con la calculadora de KDP antes de fijar
  precio (no la he verificado). *Día de Muertos* tiene 25 páginas y solo admite prémium.
- La edición antigua se retira cuando la nueva esté a la venta, para no competir con nosotros mismos.

Expectativa honesta: pasar de ≈ 4 copias al mes entre los cuatro libros a 30–60 si E5 llega a la media de su estante. Es
una estimación sin precedente propio; se sabrá a los 90 días.

## 4. Cuánto puede dar

Con la regalía de ≈ £2,6 por copia del 24 nov:

- **Prueba aprobada (E1 + E2):** si cada uno llega a lo que venden hoy los independientes de su estante (1–2 al día),
  60–120 copias al mes entre los dos: justo en la puerta de 60 del 31 jul. Si se quedan en lo que vende el mediano
  (0,8), no la cruzan.
- **Los doce títulos a ≈ 1 al día:** ≈ 4.400 copias al año, ≈ £11k de regalías. Como captación, con el supuesto del
  24 nov (2 % de compradores reserva prueba, 45 % se queda): ≈ 40 familias, ≈ £10k de contribución a 12 meses.
- Para comparar: el MRR es de £120,5k al mes. Esto no mueve el objetivo de 6.000 plazas.

## 5. Actualización del 3 dic, ≈ 18:15 Bali: respuestas de Lucia, KDP y correcciones

### Decisiones de Lucia

- **Canadá sí es mercado de Diluu.** Dato de contraste: 26 familias con suscripción viva pagan en CAD (≈ 1,3 % de ≈ 2.000;
  Stripe Sigma, 3 dic; todas sin país en la dirección, por eso el recuento por país daba 2).
- **Los libros son para darnos a conocer**, no una fuente de ingresos: todos llevan al final la información de la clase
  de prueba. Hay que actualizar los cuatro que ya existen.
- OK a: E5 (El Mundo Mágico bilingüe retitulado), E6 (Día de Muertos bilingüe antes del 31 ago 2027), tienda principal
  EE. UU., un solo nombre de autora y sello para lo nuevo, palabras clave decididas por Claude con criterio de búsqueda,
  descripciones nuevas con Diluu, categorías infantiles y publicar los borradores.

### Tres correcciones a lo que escribí por la tarde

1. **Papel y Kindle de *El Mundo Mágico* ya estaban unidos en Amazon** (.com y .co.uk). Lo separado era la estantería de
   KDP: ya está enlazada («Link existing paperback»). No había nada que arreglar en la tienda.
2. **«Grandes editoriales» era verdad a medias.** Estante «cuentos en español para niños de 3-5 años» (Amazon.com, 3 dic):
   Cottage Door Press ocupa 5 de los 9 primeros con tomos en tapa dura a $10,99–12,99 (dos de 365 cuentos a ≈ 18–20 copias
   al día, con 1.363 y 7.229 valoraciones), pero hay independientes en tapa blanda a $11,89–13,99 que venden 1–5 al día
   con 18–285 valoraciones (uno de feb 2026 con 18 valoraciones, ≈ 1 al día). El problema del nuestro es el precio
   ($20,25), no el estante.
3. **El coste de impresión ya está verificado** (tabla oficial de KDP, Amazon.com, 3 dic): color prémium $1,00 + $0,08 por
   página en formato grande (112 páginas: $9,96); **color estándar (72–600 páginas) $1,00 + $0,0402 (112 páginas: $5,50)**;
   blanco y negro $2,84 hasta 110 páginas y $1,00 + $0,017 por página a partir de ahí; prémium de 24–40 páginas, $4,20.
   Con color estándar, *El Mundo Mágico* puede venderse a $13,99 con ≈ $2,89 de regalía (hoy $22,48 y ≈ $3,53). Un cuaderno
   en blanco y negro de 110 páginas a $11,99 deja ≈ $4,35.

### Qué buscan las familias que quieren conservar el idioma (pregunta de Lucia)

Segunda pasada de sugerencias (86 términos, `scripts/amazon-semillas-herencia-2026-12.json`,
`data/amazon-sugerencias-herencia-2026-12-03.json`), ocho búsquedas más y 44 fichas
(`data/amazon-estantes-herencia-fichas-2026-12-03.csv`). De más a menos señal:

| Necesidad | Qué escriben | Quién vende y cuánto (copias al día, estimación) | Para Diluu |
| --- | --- | --- | --- |
| Enseñar a leer y escribir en español en casa | «aprender a leer en español», «silabario en español para niños», «learn to read in spanish for kids», «aprender a leer y escribir en español» | Independientes, 0,8–2,3 | E1 y E2 |
| Cuentos en español por edad | «cuentos en español para niños de 3-5 años», «libros en español para niños de 2, 5, 7, 10 años» | Cottage Door Press 1,5–20; independientes 1–5 | E7 |
| Cuentos bilingües | «spanish english bilingual short stories for kids» | Independientes, ≈ 1,2 | E5 |
| Ver su cultura en los libros | «no sabo kids books», «hispanic heritage month books for kids» | Si Sabo Kids (Blue Star Press): 1,2–6 por libro y ≈ 53 el pack, todo cartoné | E6; KDP no imprime cartoné |
| Un plan para casa | «homeschool spanish curriculum», «spanish curriculum for homeschool kindergarten» | Un título para hijos de hispanohablantes: $38,89, ≈ 0,4, 33 valoraciones | E8 (propuesta) |
| Lectura para 8–12 años | «spanish chapter books for kids 8-10», «spanish graphic novels for kids» | HarperCollins y Scholastic a $5,57–7,47 (4–10) | Sin hueco |
| Consejos para padres | «raising bilingual children», «one parent one language book» | Nueve títulos, 0,03–0,3 | Solo como guía (G1, en reserva) |
| Canciones | «spanish songs for kids», «canciones infantiles tonie» | Se busca en audio (Tonies, Yoto, CD) | No es libro |
| Portugués | «brazilian portuguese kids books», «livros infantis em portugues do brasil» | Cuaderno líder ≈ 0,9 | En EE. UU. se busca sobre todo Brasil: dato para la variante |

Lectura: la familia de herencia compra, sobre todo, **material para enseñar a leer y escribir** y **cuentos por edad**; los
libros «sobre el bilingüismo» casi no se venden. Lo que más vende en el nicho es identidad cultural para 2–5 años en
cartoné, que no podemos fabricar en KDP.

### Lo hecho en KDP (todo en borrador, nada publicado)

| Libro | Tienda principal | Categorías nuevas | Palabras clave y descripción |
| --- | --- | --- | --- |
| Día de Muertos (papel) | Reino Unido → EE. UU. | Holidays & Celebrations › Day of the Dead · Explore the World › Mexico › Fiction · Multicultural Stories › Hispanic & Latino | 7 nuevas; descripción de 455 → 1.571 caracteres |
| El Mundo Mágico español (papel) | Reino Unido → EE. UU. | Short Story Collections · Language Study › Spanish · Activity Books › General | 7 nuevas; ≈ 300 → 1.570 |
| El Mundo Mágico bilingüe (papel) | Reino Unido → EE. UU. | Language Study › Spanish · Short Story Collections · Activity Books › General | 7 nuevas; 1.527 caracteres |
| Learn Spanish with Pepe (papel) | Ya EE. UU. | Language Study › Spanish · Early Learning › Language · Basic Concepts › Words | 7 nuevas; 1.399 caracteres |
| Los tres Kindle | Reino Unido → EE. UU. | Children's eBooks › Language Study › Spanish · Activity Books › General (o Basic Concepts › Language) · Multicultural Stories › Hispanic & Latino | Las mismas del papel |

- Precios: los del papel coinciden con los vivos en Amazon.com y .co.uk (comprobado ficha a ficha). En Kindle, cambiar la
  tienda principal recalculó los precios (≈ +6,6 % en dos títulos y −3,7 % en otro): **los devolví a los valores
  originales** y lo comprobé recargando.
- En los Kindle contesté «No» a la pregunta de contenido sexual explícito, que estaba sin responder y bloqueaba las
  categorías (son cuentos infantiles ya a la venta).
- Las descripciones dicen «Diluu (antes HeySpanish)» y mandan a buscar las canciones por HeySpanish, porque el perfil de
  Spotify sigue con ese nombre.
- **Falta para publicar:** la pregunta obligatoria de KDP sobre uso de IA (textos, imágenes o traducciones) está sin
  responder en los cuatro libros en papel y en los tres Kindle. Es una declaración de la autora: la contesta Lucia.
  **Actualización 4 dic, ≈ 18:40 Bali:** Lucia declara que no se usó IA; los siete enviados a publicación. En los dos
  libros en papel de *El Mundo Mágico* se quitó la Expanded Distribution para poder publicar (ver
  docs/planes/kdp-fichas-pepe-propuesta-2026-11.md).
- El cambio de categorías no se puede deshacer; los valores anteriores están en
  `docs/planes/kdp-fichas-pepe-propuesta-2026-11.md`.

### Respuestas cortas

- **¿Una edición nueva pierde las valoraciones?** Sí: ISBN y ficha nuevos, 0 valoraciones. KDP puede unirlas si el
  contenido es en esencia el mismo; con título nuevo y texto bilingüe no hay garantía. Se pierden 7 (EE. UU.) y 6 (Reino
  Unido) en *El Mundo Mágico* bilingüe y 0 en *Día de Muertos*.
- **¿Se puede cambiar el PDF de *Learn Spanish with Pepe*?** Sí. Subir un interior nuevo a la misma ficha no es una
  edición nueva: conserva ISBN, posición y las 19 valoraciones. Hace falta el fichero editable; si cambia el número de
  páginas, se ajusta el lomo.
- Por eso «nueva edición de todos» se queda en: interior nuevo en la misma ficha (R1) y segunda edición solo donde el
  título no lo busca nadie (E5, E6 y, como propuesta, E7).

### Pendiente de Lucia

1. Declaración de IA de KDP, para publicar los siete borradores.
2. E7 (segunda edición de *El Mundo Mágico* en español) y E8 (programa para casa): propuestas nuevas.
3. Ficha de francés para Canadá (F1 y F2, tope £600).
4. Qué da el código de la página «Para familias» (la prueba cuesta 3 € o 4 $).

## Decisiones para Lucia (lista de la tarde; lo vigente está en la sección 5)

1. **Publicar ya el borrador de KDP** de los cuatro libros (lo haces tú desde KDP). Si quieres, antes sustituyo en el
   borrador las siete casillas por las de la sección 3: necesito tu OK para escribir en KDP.
2. **Categorías:** sigue sin decidirse la tienda principal (Reino Unido o EE. UU.). Mi propuesta es EE. UU.: ahí están
   las búsquedas y los estantes medidos.
3. **Segunda edición de dos libros (E5 y E6):** ¿sí o no? Coste: maquetación y horas; sin ilustración nueva. No choca
   con «no más cuentos a color» porque el contenido ya existe.
4. **Francés para Canadá (F1 y F2):** es el estante con mejor señal, pero abre un mercado que Diluu no trabaja. Si se
   hace, propongo ficha propia: tope £600, éxito = ≥ 60 copias al mes entre los dos a los 90 días de publicar, revisión
   a los 120 días. La ventana se cierra: en diez semanas han entrado nueve títulos.
5. **Portugués (P1 / P2):** espera a la decisión de variante del lanzamiento de enero.
6. **Autora y sello de los libros nuevos:** un solo nombre de autora en todos y decidir si el sello es Diluu (ISBN
   propio) o «Independently published» (ISBN gratuito de KDP).

## Lo que falta

Volúmenes de búsqueda (haría falta una herramienta de pago o Amazon Ads); curva de posición a ventas de Canadá y Reino
Unido; leer los interiores de Pepe; ver si el título de portugués europeo
aguanta su posición dentro de un mes; histórico completo de KDP (pendiente desde el 24 nov).
