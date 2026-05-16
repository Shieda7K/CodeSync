import { Router } from 'express';

export function createAuthRoutes({ authService }) {
  const router = Router();

  router.post('/login', async (req, res) => {
    try {
      const { email, password } = req.body;
      const user = await authService.login(email, password);

      res.json({
        id: user.id.toString(),
        name: user.name,
        email: user.email,
        token: "TOKEN_JWT_FAKE",
        company: user.company,
        erpType: user.erpType,
        color: user.themeColor
      });
    } catch (error) {
      res.status(401).json({ message: error.message });
    }
  });

  return router;
}