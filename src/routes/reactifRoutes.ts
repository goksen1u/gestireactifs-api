import { Hono } from "hono"
import { ReactifHandler } from "../handlers/ReactifHandler"
import { authMiddleware } from "../middlewares/authMiddleware"
import { jwtMiddleware } from "../middlewares/jwtMiddleware"
import { validateCreateReactif, validateUpdateReactif } from "../middlewares/validators"

export const reactifRoutes = new Hono()
const handler = new ReactifHandler()

// Routes publiques
reactifRoutes.get("/", (c) => handler.getAllReactifs(c))
reactifRoutes.get("/search", (c) => handler.searchReactifs(c))
reactifRoutes.get("/:id", (c) => handler.getReactifById(c))

// Routes privees avec cle API
reactifRoutes.post("/", authMiddleware, validateCreateReactif, (c) => handler.createReactif(c))
reactifRoutes.put("/:id", authMiddleware, validateUpdateReactif, (c) => handler.updateReactif(c))
reactifRoutes.delete("/:id", authMiddleware, (c) => handler.deleteReactif(c))

// Routes privees avec JWT
reactifRoutes.get("/jwt/me", jwtMiddleware, (c) => handler.getMyReactifs(c))
reactifRoutes.post("/jwt", jwtMiddleware, validateCreateReactif, (c) => handler.createReactif(c))
reactifRoutes.put("/jwt/:id", jwtMiddleware, validateUpdateReactif, (c) => handler.updateReactif(c))
reactifRoutes.delete("/jwt/:id", jwtMiddleware, (c) => handler.deleteReactif(c))