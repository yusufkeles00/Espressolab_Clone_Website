import type { NextFunction, Request, Response } from 'express'
import type { ApiErrorBody, ApiErrorCode, PageMeta } from '../../types'

/** Uçların bilinçli olarak döndürdüğü hatalar (404, 400) */
export class ApiError extends Error {
  constructor(readonly status: number, readonly code: ApiErrorCode, message: string) {
    super(message)
  }
}

export const notFound = (what: string): ApiError => new ApiError(404, 'NOT_FOUND', `${what} bulunamadı.`)
export const badRequest = (message: string): ApiError => new ApiError(400, 'BAD_REQUEST', message)

export const sendNotFound = (req: Request, _res: Response, next: NextFunction): void =>
  next(new ApiError(404, 'NOT_FOUND', `${req.method} ${req.path} diye bir uç yok.`))

// Express hata yakalayıcıyı dört parametresinden tanır; bu yüzden _next silinmemeli.
export const handleErrors = (error: unknown, _req: Request, res: Response<ApiErrorBody>, _next: NextFunction): void => {
  if (error instanceof ApiError) {
    res.status(error.status).json({ error: { code: error.code, message: error.message } })
    return
  }
  console.error(error)
  res.status(500).json({ error: { code: 'INTERNAL_ERROR', message: 'Beklenmeyen bir hata oluştu.' } })
}

export const paginate = <T>(items: T[], page: number, limit: number): { data: T[]; meta: PageMeta } => ({
  data: items.slice((page - 1) * limit, page * limit),
  meta: { page, limit, total: items.length, totalPages: Math.max(1, Math.ceil(items.length / limit)) },
})
