import type { Request } from 'express'
import { badRequest } from './http'

/** Sorgu parametresini tek metin olarak okur; dizi veya nesne gelirse 400 döner. */
export const readText = (req: Request, name: string): string | undefined => {
  const value = req.query[name]
  if (value === undefined || value === '') return undefined
  if (typeof value !== 'string') throw badRequest(`"${name}" tek bir değer olmalı.`)
  return value.trim().slice(0, 200)
}

/** Virgülle ayrılmış listeyi okur: brand=termoda,lab-secki */
export const readList = (req: Request, name: string): string[] =>
  (readText(req, name) ?? '').split(',').map((v) => v.trim()).filter(Boolean)

export const readNumber = (req: Request, name: string, min = 0): number | undefined => {
  const raw = readText(req, name)
  if (raw === undefined) return undefined
  const value = Number(raw)
  if (!Number.isFinite(value) || value < min) throw badRequest(`"${name}" en az ${min} olan bir sayı olmalı.`)
  return value
}

export const readFlag = (req: Request, name: string): boolean => readText(req, name) === 'true'

export const readOneOf = <T extends string>(req: Request, name: string, allowed: readonly T[], fallback: T): T => {
  const raw = readText(req, name)
  if (raw === undefined) return fallback
  const match = allowed.find((option) => option === raw)
  if (!match) throw badRequest(`"${name}" şunlardan biri olmalı: ${allowed.join(', ')}.`)
  return match
}

export const readPaging = (req: Request, defaultLimit: number): { page: number; limit: number } => ({
  page: Math.floor(readNumber(req, 'page', 1) ?? 1),
  limit: Math.min(48, Math.floor(readNumber(req, 'limit', 1) ?? defaultLimit)),
})

/** Türkçe karakterleri sadeleştirir: "Çay" ile "cay" eşleşir. */
export const normalize = (value: string): string =>
  value.toLocaleLowerCase('tr').replace(/ı/g, 'i').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
