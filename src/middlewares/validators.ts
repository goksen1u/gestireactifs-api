import { zValidator } from "@hono/zod-validator"
import { z } from "zod"

const urlField = z.string().url().optional().or(z.literal(""))

const createReactifSchema = z.object({
    reference: z.string().min(1, "Référence requise").max(50),
    libelle: z.string().min(1, "Libellé requis").max(255),
    classe_IVDR: z.string().max(50).optional(),
    conditionnement: z.string().max(255).optional(),
    FDS_URL: urlField,
    stress_URL: urlField
})

const updateReactifSchema = z.object({
    reference: z.string().min(1).max(50).optional(),
    libelle: z.string().min(1).max(255).optional(),
    classe_IVDR: z.string().max(50).optional(),
    conditionnement: z.string().max(255).optional(),
    FDS_URL: urlField,
    stress_URL: urlField
})

export const validateCreateReactif = zValidator("json", createReactifSchema)
export const validateUpdateReactif = zValidator("json", updateReactifSchema)
