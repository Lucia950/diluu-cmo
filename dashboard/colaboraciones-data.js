// Configuración de la herramienta «Colaboraciones de Diluu» (creadoras y familias del programa de contenidos).
// Aquí no hay ninguna ficha: las fichas viven en la base del artefacto (colección `colabs`) y no se suben a git.
// Lo que sí vive aquí: fases, reglas de los avisos y plantillas de mensajes. Cambiar una regla = cambiar este fichero
// y republicar. Las cifras de `reglas` son de Claude (24 dic 2026), sin dato propio: Lucia las confirma o las cambia.
window.COLAB = {
  equipo: [
    { id: 'Daniela', idiomas: ['es'] },
    { id: 'Morgane', idiomas: ['fr'] },
    { id: 'Evelyn', idiomas: ['pt'] },
    { id: 'Lucia', idiomas: ['es', 'fr', 'pt'] },
  ],
  idiomas: { es: 'Español', fr: 'Francés', pt: 'Portugués' },
  // Orden del embudo. `abierta` = sale como columna; las demás son cierres y se ven con «Ver cerradas».
  fases: [
    { id: 'prospecto', n: 'Por contactar', abierta: true, d: 'La hemos encontrado y todavía no le hemos escrito.' },
    { id: 'contactada', n: 'Contactada', abierta: true, d: 'Le hemos escrito y esperamos respuesta. La herramienta avisa de cada seguimiento.' },
    { id: 'negociacion', n: 'En conversación', abierta: true, d: 'Ha contestado y estamos hablando de condiciones.' },
    { id: 'arranque', n: 'Acuerdo cerrado', abierta: true, d: 'Hay acuerdo: falta contrato, clase de prueba o primera fecha de entrega.' },
    { id: 'activa', n: 'Activa', abierta: true, d: 'Está entregando contenido y, si es canje, asistiendo a clase.' },
    { id: 'pausa', n: 'En pausa', d: 'Colaboración parada de acuerdo con ella; se retoma más adelante.' },
    { id: 'terminada', n: 'Terminada', d: 'La colaboración acabó. Si tenía plazas gratis o descuento, hay que quitarlos en el panel.' },
    { id: 'sinrespuesta', n: 'Sin respuesta', d: 'No contestó después de los seguimientos.' },
    { id: 'descartada', n: 'Descartada', d: 'No encaja (tarifa, métricas, edad de los hijos…). Lleva motivo.' },
  ],
  tiposAcuerdo: { canje: 'Canje (clases por vídeos)', pago: 'Pago por vídeo', mixto: 'Canje + pago', descuento: 'Descuento por contenido' },
  origenes: { contactamos: 'La contactamos', 'nos-contacto': 'Nos contactó', remitida: 'Nos la pasaron', programa: 'Programa de contenidos' },
  canales: { instagram: 'Instagram', email: 'Email', whatsapp: 'WhatsApp' },
  reglas: {
    seguimiento1: 5,          // días desde el primer mensaje sin respuesta → seguimiento 1
    seguimiento2: 7,          // días desde el seguimiento 1 → seguimiento 2
    cierre: 7,                // días desde el seguimiento 2 → pasa a «Sin respuesta»
    conversacionParada: 7,    // días sin movimiento en «En conversación»
    arranqueParado: 10,       // días con acuerdo cerrado y sin arrancar
    entregaAviso: 3,          // días antes de la fecha acordada de un vídeo
    faltasSeguidas: 2,        // faltas sin avisar seguidas → aviso
    faltasPct: 40,            // % de clases perdidas sin avisar en 8 semanas → aviso
    acuerdoCaduca: 14,        // días antes del fin del acuerdo
    famRecordar: 30,          // familia del programa: días sin contenido → recordatorio
    famRevisar: 45,           // familia del programa: días sin contenido → revisar si mantiene el descuento
    metaContactos: 10,        // contactos nuevos por semana y por idioma
  },
  // Huecos: {nombre} {hijo} {dias} {faltas} {fecha}. `de`: 'hoja' = texto que ya usaba el equipo; 'claude' = escrito por
  // Claude el 24 dic 2026, sin revisar (los de portugués, además, sin revisar por nadie que lo hable).
  plantillas: [
    { id: 'primer', n: 'Primer contacto', para: 'creadora', canal: 'instagram', textos: {
      es: { de: 'hoja', t: '¡Hola, {nombre}! 😊 Somos Diluu 💙\nNos encanta el contenido que compartes sobre la aventura de criar a tus hijos entre dos idiomas. En Diluu estamos buscando familias hispanohablantes que vivan en el exterior y que quieran que sus hijos hablen español para una colaboración muy especial. Creemos que nuestra metodología podría encajar muy bien contigo. ¿Te gustaría que te contáramos de qué se trata? 💛' },
      pt: { de: 'hoja', t: 'Olá, {nombre}! Tudo bem? 😊\n\nSomos a Diluu! 💙\n\nAcompanhamos seu conteúdo e gostamos muito da forma como você compartilha suas experiências e conhecimentos com sua comunidade.\n\nA Diluu é uma plataforma de ensino de idiomas que já desenvolve um trabalho com cursos de espanhol e francês e, a partir de janeiro, também contará com o ensino de português brasileiro!\n\nEstamos buscando criadores de conteúdo com perfis que tenham conexão com essa nova proposta e acreditamos que pode haver uma oportunidade muito interessante de colaboração.\n\nGostaríamos de apresentar um pouquinho mais do nosso projeto e conhecer seu interesse em trabalhar conosco. Você teria interesse em conversar sobre isso? ✨' },
    } },
    { id: 'seg1', n: 'Seguimiento 1', para: 'creadora', canal: 'instagram', textos: {
      es: { de: 'claude', t: '¡Hola, {nombre}! 💙 Te escribimos hace unos días desde Diluu por una colaboración para tus hijos. Por si se te pasó el mensaje: son clases de español en directo para niños de 4 a 12 años, y nos encantaría contarte la propuesta. ¿Te la mandamos por aquí?' },
      pt: { de: 'claude', t: 'Oi, {nombre}! 💙 Escrevemos há alguns dias aqui da Diluu sobre uma parceria. Caso a mensagem tenha passado batido: são aulas de português ao vivo para crianças de 4 a 12 anos que crescem fora do Brasil, e adoraríamos te contar a proposta. Podemos mandar por aqui?' },
    } },
    { id: 'seg2', n: 'Seguimiento 2 (último)', para: 'creadora', canal: 'instagram', textos: {
      es: { de: 'claude', t: '¡Hola, {nombre}! Último mensaje por nuestra parte para no molestarte 😊 Si en algún momento te apetece que tus hijos prueben las clases de Diluu y hacer algo juntas, escríbenos cuando quieras. ¡Un abrazo! 💛' },
      pt: { de: 'claude', t: 'Oi, {nombre}! Última mensagem da nossa parte, para não incomodar 😊 Se em algum momento você quiser que seus filhos conheçam as aulas da Diluu e fazer algo junto com a gente, é só escrever. Um abraço! 💛' },
    } },
    { id: 'propuesta', n: 'Propuesta de canje', para: 'creadora', canal: 'instagram', textos: {
      es: { de: 'hoja', t: '¡Hola, {nombre}! 💙 Estuvimos revisando tu contenido y creemos que podemos hacer cosas muy bonitas juntas.\n\nNuestra propuesta es regalarte 30 días de nuestras clases de español para tus hijos (de 4 a 12 años). A cambio, te pediríamos 2 vídeos cortos, de 45 segundos como máximo, tipo testimonio o enseñando cómo son sus clases (1 vídeo cada 15 días). Uno de los dos se publicaría como colaboración entre ambas cuentas.\n\nSi te suena bien, pásanos por favor tu número de WhatsApp y un correo electrónico ✨' },
      pt: { de: 'claude', t: 'Oi, {nombre}! 💙 Olhamos seu conteúdo com carinho e achamos que podemos fazer algo muito bonito juntas.\n\nNossa proposta é presentear você com 30 dias das nossas aulas de português para seus filhos (de 4 a 12 anos). Em troca, pediríamos 2 vídeos curtos, de até 45 segundos, em formato de depoimento ou mostrando como são as aulas (1 vídeo a cada 15 dias). Um deles seria publicado como collab entre as duas contas.\n\nSe fizer sentido para você, pode nos passar seu WhatsApp e um e-mail? ✨' },
    } },
    { id: 'video', n: 'Recordatorio de vídeo', para: 'creadora', canal: 'whatsapp', textos: {
      es: { de: 'claude', t: '¡Hola, {nombre}! 💙 ¿Cómo vais? Te escribo por el vídeo que habíamos quedado para el {fecha}. ¿Para cuándo crees que podrás mandárnoslo? Si te viene mejor otra fecha o necesitas ideas para grabarlo, dímelo y lo vemos.' },
      pt: { de: 'claude', t: 'Oi, {nombre}! 💙 Tudo bem por aí? Estou escrevendo sobre o vídeo que combinamos para {fecha}. Para quando você acha que consegue nos enviar? Se outra data for melhor ou se precisar de ideias para gravar, me avisa e vemos juntas.' },
    } },
    { id: 'asistencia', n: 'No está viniendo a clase', para: 'creadora', canal: 'whatsapp', textos: {
      es: { de: 'claude', t: '¡Hola, {nombre}! 💙 Hemos visto que {hijo} no ha podido conectarse a sus últimas {faltas} clases. ¿Va todo bien? Su plaza forma parte de nuestra colaboración, y la profe y el grupo cuentan con {hijo} cada semana. Si necesitáis cambiar de horario o pausar unas semanas, dínoslo y lo arreglamos; y si preferís dejarlo, también, y liberamos la plaza para otra familia.' },
      pt: { de: 'claude', t: 'Oi, {nombre}! 💙 Vimos que {hijo} não conseguiu participar das últimas {faltas} aulas. Está tudo bem? A vaga faz parte da nossa parceria, e a professora e a turma contam com {hijo} toda semana. Se precisarem mudar de horário ou pausar algumas semanas, é só avisar e a gente resolve; e se preferirem parar, tudo bem também, e liberamos a vaga para outra família.' },
    } },
    { id: 'fam-recordar', n: 'Familia: recordatorio de contenido', para: 'familia', canal: 'whatsapp', textos: {
      es: { de: 'claude', t: '¡Hola, {nombre}! 💙 ¿Qué tal va {hijo} con sus clases? Te escribimos por el programa de contenidos: hace {dias} días que no recibimos ningún vídeo. ¿Podrías mandarnos uno de la próxima clase? Con 20–30 segundos de {hijo} participando nos vale. ¡Gracias por ayudarnos a que más familias nos conozcan!' },
      en: { de: 'claude', t: 'Hi {nombre}! 💙 How is {hijo} getting on in class? We\'re writing about the content programme: it\'s been {dias} days since we last received a video. Could you send us one from the next class? 20–30 seconds of {hijo} taking part is perfect. Thank you for helping more families find us!' },
      fr: { de: 'claude', t: 'Bonjour {nombre} ! 💙 Comment se passent les cours de {hijo} ? Nous vous écrivons au sujet du programme de contenus : nous n\'avons pas reçu de vidéo depuis {dias} jours. Pourriez-vous nous en envoyer une du prochain cours ? 20 à 30 secondes de {hijo} en train de participer suffisent. Merci de nous aider à faire connaître Diluu !' },
    } },
    { id: 'fam-descuento', n: 'Familia: el descuento depende del contenido', para: 'familia', canal: 'whatsapp', textos: {
      es: { de: 'claude', t: '¡Hola, {nombre}! 💙 Te escribimos por el programa de contenidos. El 30 % de descuento en las clases de {hijo} va ligado a recibir vídeos de sus clases, y llevamos {dias} días sin ninguno. Si nos mandas uno antes del {fecha}, mantenemos el descuento tal cual; si ahora mismo no os viene bien seguir en el programa, no pasa nada: la cuota volvería al precio normal en el siguiente cobro. ¿Cómo lo ves?' },
      en: { de: 'claude', t: 'Hi {nombre}! 💙 We\'re writing about the content programme. The 30% discount on {hijo}\'s classes is tied to receiving videos from the classes, and we haven\'t had one for {dias} days. If you send us one before {fecha}, the discount stays exactly as it is; if the programme doesn\'t suit you right now, that\'s completely fine: the fee would go back to the regular price from the next payment. What would you prefer?' },
      fr: { de: 'claude', t: 'Bonjour {nombre} ! 💙 Nous vous écrivons au sujet du programme de contenus. La réduction de 30 % sur les cours de {hijo} est liée à l\'envoi de vidéos des cours, et nous n\'en avons pas reçu depuis {dias} jours. Si vous nous en envoyez une avant le {fecha}, la réduction reste inchangée ; si le programme ne vous convient plus en ce moment, aucun souci : le tarif reviendrait au prix normal au prochain paiement. Qu\'en pensez-vous ?' },
    } },
  ],
}
