const express = require("express");
const { generateReply } = require("../services/aiService");

const router = express.Router();

/**
 * POST /ai/reply
 */
router.post("/reply", async (req, res) => {
  try {
    const { emailText } = req.body;

    if (!emailText) {
      return res.status(400).json({
        success: false,
        message: "Email text is required",
      });
    }

    const reply = await generateReply(emailText);

    res.json({
      success: true,
      reply,
    });
  } catch (err) {
    console.error("OPENAI ERROR:", err);

    res.status(500).json({
      success: false,
      message: err.message || "AI reply generation failed",
    });
  }
});

module.exports = router;
