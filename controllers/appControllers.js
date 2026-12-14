const db = require("../models/db");

//home controller
const home = async (req, res) => {
  const messages = await db.getAllMessages();

  if (!messages) {
    res.status(404).send("No message found");
  }

  res.render("pages/index", { messages, title: "Mini Message Board" });
};

const createMessage = (req, res) => {
  res.render("pages/form", { title: "New Message" });
};

const messagePost = async (req, res) => {
  const { text, username } = req.body;
  await db.insertMessage(text, username);

  res.redirect("/");
};

const openMessage = async (req, res) => {
  const [message] = await db.getMessageById(req.params.id);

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
