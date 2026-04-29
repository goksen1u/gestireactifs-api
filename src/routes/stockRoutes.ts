import { Hono } from "hono"
import { FaitsStockHandler } from "../handlers/FaitsStockHandler"

export const stockRoutes = new Hono()
const handler = new FaitsStockHandler()

stockRoutes.get("/", (c) => handler.getAllStocks(c))
stockRoutes.get("/:id", (c) => handler.getStockById(c))