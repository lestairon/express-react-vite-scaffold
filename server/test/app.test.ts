import { expect, test, describe } from 'vitest'
import app from '../src/app'
import request from 'supertest'

describe('/api/health', () => {
  test('returns ok', async () => {
    const res = await request(app).get('/api/health')

    expect(res.status).toBe(200)
    expect(res.type).toBe('application/json')
    expect(res.body).toEqual({ status: 'ok' })
  })
})
