import express from "express";
const router = express.Router();

router.post("/login", async (req, res) => {
  const { phone } = req.body;

  // TODO: integrate real OTP
  return res.json({
    token: "dummy-jwt-token",
    user: { phone },
  });
});

export default router;