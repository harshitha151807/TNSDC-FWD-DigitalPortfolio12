function submitForm(event) {

  event.preventDefault();

  document.getElementById("response").innerText =

    "✅ Thanks for contacting me! I’ll reply soon.";

  event.target.reset();

}