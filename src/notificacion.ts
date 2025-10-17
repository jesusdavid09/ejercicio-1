type NotificacionEmail = {
  tipo: "email";
  destinatario: string;
  asunto: string;
  cuerpo: string;
};

type NotificacionSMS = {
  tipo: "sms";
  numero: string;
  mensaje: string;
};

type NotificacionPush = {
  tipo: "push";
  titulo: string;
  contenido: string;
  dispositivo: string;
};

type Notificacion = NotificacionEmail | NotificacionSMS | NotificacionPush;

function enviarNotificacion(n: Notificacion) {
  if (n.tipo === "email") {
    console.log("Enviando EMAIL a:", n.destinatario);
    console.log("Asunto:", n.asunto);
    console.log("Cuerpo:", n.cuerpo);
  } else if (n.tipo === "sms") {
    console.log("Enviando SMS a:", n.numero);
    console.log("Mensaje:", n.mensaje);
  } else if (n.tipo === "push") {
    console.log("Enviando PUSH a:", n.dispositivo);
    console.log("Título:", n.titulo);
    console.log("Contenido:", n.contenido);
  }
}

const email: NotificacionEmail = {
  tipo: "email",
  destinatario: "usuario@correo.com",
  asunto: "Bienvenido",
  cuerpo: "Gracias por registrarte.",
};

const sms: NotificacionSMS = {
  tipo: "sms",
  numero: "+573001112233",
  mensaje: "Tu pedido ha sido enviado.",
};

const push: NotificacionPush = {
  tipo: "push",
  titulo: "Nueva actualización",
  contenido: "Descárgala ahora.",
  dispositivo: "ABC123XYZ",
};

enviarNotificacion(email);
enviarNotificacion(sms);
enviarNotificacion(push);

export {};
