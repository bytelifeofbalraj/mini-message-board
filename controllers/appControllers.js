const db = require("../models/db");

//obj to array
const messages = db.messages;

//home contorller
const home = async (req, res) => {
  if (!messages) {
    res.status(404).send("No message found");
  }

  res.render("pages/index", { messages, title: "Mini Message Board" });
};

const createMessage = (req, res) => {
  res.render("pages/form", { title: "New Message" });
};

const messagePost = (req, res) => {
  const newMessage = req.body;
  let idCounter = messages.length + 1;

  const date = new Date();

  const formattedDate = date
    .toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
      timeZoneName: "short",
    })
    .toUpperCase()
    .replace("IST", "(IST)");

  messages.push({
    id: idCounter,
    text: newMessage.text,
    user: newMessage.user,
    added: formattedDate,
  });

  idCounter++;

  res.redirect("/");
};

const openMessage = (req, res) => {
  const message = messages.find((message) => {
    if (message.id === Number(req.params.id)) {
      return message;
    }
  });

  console.log("message: ", message);

  if (!message) {
    console.log("Reached 404 branch");
    res.status(404).render("errors/errors", { title: "Message not found" });
    return;
  }

  //rendering
  res.render("pages/openMessage", { message: message });
};

module.exports = { home, createMessage, messagePost, openMessage };
