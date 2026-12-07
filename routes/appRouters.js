const Router = require("express");
const router = Router();

const {
  home,
  createMessage,
  messagePost,
  openMessage,
} = require("../controllers/appControllers");

router.get("/", home);
router.get("/new", createMessage);
router.post("/new", messagePost);
router.get("/message/:id", openMessage);

module.exports = router;
