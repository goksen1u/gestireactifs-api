import { Hono } from "hono"
import { AuthHandler } from "../handlers/AuthHandler"

export const authRoutes = new Hono()
const handler = new AuthHandler()

authRoutes.post("/register", (c) => handler.register(c))
authRoutes.post("/login", (c) => handler.login(c))

