import { expect, describe, test } from "vitest";
import { z } from 'zod'
import loadFixture from "../src/data";


describe('loadFixture', () => {
  describe('when loading json data', () => {
    test('successfully parses json objects', async () => {
      const schema = z.object({
        id: z.coerce.number(),
        title: z.string(),
        assignee: z.string(),
        due: z.string(),
        status: z.string(),
      })
      const rows = await loadFixture('tasks.json', schema)

      expect(rows).toHaveLength(3)
    })
  })

  describe('when loading csv data', () => {
    describe('when loading clean csv', () => {
      test('successfully parses csv objects', async () => {
        const schema = z.object({
          order_id: z.string(),
          status: z.string(),
          amount: z.coerce.number(),
          customer_name: z.string()
        })
        const rows = await loadFixture('orders.clean.csv', schema)

        expect(rows).toHaveLength(3)
      })
    })

    describe('when loading dirty csv', () => {
      test('rejects the file and reports the invalid rows', async () => {
        const schema = z.object({
          order_id: z.string(),
          customer_id: z.string().min(1),
          amount: z.string().min(1).transform(Number).pipe(z.number().nonnegative())
        })

        await expect(loadFixture('orders.dirty.csv', schema)).rejects.toMatchObject({
          issues: [
            { path: [3, 'amount'] },
            { path: [4, 'customer_id'] },
            { path: [4, 'amount'] },
            { path: [5, 'amount'] }
          ]
        })
      })
    })
  })
})
