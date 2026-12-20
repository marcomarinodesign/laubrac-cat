(function () {
  var CONTACT_EMAIL = "info@laubrac.cat";
  var PHONE = "+34 608 407 579";

  var copy = {
    ca: {
      invalid:
        "Revisa el formulari: cal un nom, una empresa, un correu vàlid i un missatge.",
      success:
        "S'ha obert el client de correu amb el teu missatge. Envia'l a " +
        CONTACT_EMAIL +
        ". Si no s'obre, escriu a " +
        CONTACT_EMAIL +
        " o truca al " +
        PHONE +
        ".",
      subject: "Contacte web — {name}",
      labels: { name: "Nom", company: "Empresa", email: "Correu", message: "Missatge" },
    },
    es: {
      invalid:
        "Revisa el formulario: hace falta un nombre, una empresa, un correo válido y un mensaje.",
      success:
        "Se ha abierto el cliente de correo con tu mensaje. Envíalo a " +
        CONTACT_EMAIL +
        ". Si no se abre, escribe a " +
        CONTACT_EMAIL +
        " o llama al " +
        PHONE +
        ".",
      subject: "Contacto web — {name}",
      labels: {
        name: "Nombre",
        company: "Empresa",
        email: "Correo",
        message: "Mensaje",
      },
    },
    en: {
      invalid:
        "Please complete the form with a name, company, valid email, and message.",
      success:
        "Your email client should now be open with the message. Send it to " +
        CONTACT_EMAIL +
        ". If it does not open, write to " +
        CONTACT_EMAIL +
        " or call " +
        PHONE +
        ".",
      subject: "Website contact — {name}",
      labels: {
        name: "Name",
        company: "Company",
        email: "Email",
        message: "Message",
      },
    },
    fr: {
      invalid:
        "Vérifiez le formulaire : un nom, une entreprise, un e-mail valide et un message sont requis.",
      success:
        "Votre client de messagerie devrait s'ouvrir avec le message. Envoyez-le à " +
        CONTACT_EMAIL +
        ". S'il ne s'ouvre pas, écrivez à " +
        CONTACT_EMAIL +
        " ou appelez le " +
        PHONE +
        ".",
      subject: "Contact site — {name}",
      labels: {
        name: "Nom",
        company: "Entreprise",
        email: "E-mail",
        message: "Message",
      },
    },
  };

  function pageLang() {
    var lang = (document.documentElement.getAttribute("lang") || "ca").slice(0, 2);
    return copy[lang] ? lang : "ca";
  }

  function fieldValue(form, id) {
    var el = form.querySelector("#" + CSS.escape(id));
    return el ? String(el.value || "").trim() : "";
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function setStatus(form, ok, message) {
    var wrap = form.closest(".w-form");
    if (!wrap) return;
    var done = wrap.querySelector(".w-form-done");
    var fail = wrap.querySelector(".w-form-fail");
    if (done) {
      done.style.display = ok ? "block" : "none";
      var doneText = done.querySelector("div");
      if (ok && doneText) doneText.textContent = message;
    }
    if (fail) {
      fail.style.display = ok ? "none" : "block";
      var failText = fail.querySelector("div");
      if (!ok && failText) failText.textContent = message;
    }
    if (ok) form.style.display = "none";
  }

  document.addEventListener(
    "submit",
    function (event) {
      var form = event.target;
      if (!form || form.id !== "email-form") return;

      event.preventDefault();
      event.stopImmediatePropagation();

      var t = copy[pageLang()];
      var name = fieldValue(form, "name-2");
      var company = fieldValue(form, "Company");
      var email = fieldValue(form, "Email-2");
      var message = fieldValue(form, "field-2");

      if (!name || !company || !message || !isValidEmail(email)) {
        setStatus(form, false, t.invalid);
        return;
      }

      var subject = t.subject.replace("{name}", name);
      var body = [
        t.labels.name + ": " + name,
        t.labels.company + ": " + company,
        t.labels.email + ": " + email,
        "",
        t.labels.message + ":",
        message,
      ].join("\n");

      var mailto =
        "mailto:" +
        CONTACT_EMAIL +
        "?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(body);

      setStatus(form, true, t.success);
      window.location.href = mailto;
    },
    true
  );
})();
