const pool = require("./pool");

async function getAllMessages() {
  const { rows } = await pool.query("SELECT * FROM messages");
  return rows; // a doubt is that should I use 'try catch' here or somewhere else like in the controller because if I use it here then I have to use it in each function.
}

async function insertMessage(text, username) {
  await pool.query("INSERT INTO messages(text, username) VALUES($1, $2)", [
    text,
    username,
  ]);
}

async function getMessageById(id) {
  const { rows } = await pool.query("SELECT * FROM messages WHERE id = $1", [
    id,
  ]);

  return rows;
}

module.exports = {
  getAllMessages,
  insertMessage,
  getMessageById,
};
